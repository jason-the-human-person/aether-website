import { Server as SocketIOServer } from 'socket.io';
import jwt from 'jsonwebtoken';
import { Server as HTTPServer } from 'http';

// Simple token verification function
function verifyToken(token: string): any {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
  } catch (error) {
    throw new Error('Invalid token');
  }
}

export interface SocketUser {
  id: string;
  email: string;
  role: string;
}

export class WebSocketServer {
  private io: SocketIOServer;

  constructor(server: HTTPServer) {
    this.io = new SocketIOServer(server, {
      cors: {
        origin: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
        methods: ["GET", "POST"]
      }
    });

    this.setupMiddleware();
    this.setupEventHandlers();
  }

  private setupMiddleware() {
    this.io.use(async (socket: any, next: any) => {
      try {
        const token = socket.handshake.auth.token;
        if (!token) {
          return next(new Error('Authentication error'));
        }

        const decoded = verifyToken(token);
        socket.data.user = decoded;
        next();
      } catch (error) {
        next(new Error('Authentication error'));
      }
    });
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket: any) => {
      const user = socket.data.user as SocketUser;
      console.log(`User ${user.email} connected`);

      // Join user to their role-based room
      socket.join(`role:${user.role}`);
      socket.join(`user:${user.id}`);

      // Handle maintenance updates
      socket.on('maintenance:update', (data: any) => {
        this.broadcastMaintenanceUpdate(data);
      });

      // Handle payment confirmations
      socket.on('payment:confirmed', (data: any) => {
        this.broadcastPaymentConfirmation(data);
      });

      // Handle chat messages
      socket.on('chat:message', (data: any) => {
        this.handleChatMessage(socket, data);
      });

      // Handle maintenance photo uploads
      socket.on('maintenance:photo', (data: any) => {
        this.handleMaintenancePhoto(socket, data);
      });

      socket.on('disconnect', () => {
        console.log(`User ${user.email} disconnected`);
      });
    });
  }

  // Broadcast maintenance updates to relevant users
  private broadcastMaintenanceUpdate(data: any) {
    const { propertyId, unitId, status } = data;
    
    // Notify property managers and admins
    this.io.to('role:ADMIN').to('role:MANAGER').emit('maintenance:updated', {
      ...data,
      timestamp: new Date().toISOString()
    });

    // Notify specific tenant if status changed
    if (data.tenantId) {
      this.io.to(`user:${data.tenantId}`).emit('maintenance:updated', {
        ...data,
        timestamp: new Date().toISOString()
      });
    }
  }

  // Broadcast payment confirmations
  private broadcastPaymentConfirmation(data: any) {
    const { propertyId, tenantId, amount, type } = data;

    // Notify property managers and admins
    this.io.to('role:ADMIN').to('role:MANAGER').emit('payment:confirmed', {
      ...data,
      timestamp: new Date().toISOString()
    });

    // Notify specific tenant
    if (tenantId) {
      this.io.to(`user:${tenantId}`).emit('payment:confirmed', {
        ...data,
        timestamp: new Date().toISOString()
      });
    }
  }

  // Handle chat messages
  private handleChatMessage(socket: any, data: any) {
    const { recipientId, message, type } = data;
    const sender = socket.data.user;

    const messageData = {
      id: Date.now().toString(),
      senderId: sender.id,
      senderName: `${sender.firstName} ${sender.lastName}`,
      recipientId,
      message,
      type,
      timestamp: new Date().toISOString()
    };

    // Send to recipient
    this.io.to(`user:${recipientId}`).emit('chat:message', messageData);
    
    // Send back to sender for confirmation
    socket.emit('chat:message', messageData);
  }

  // Handle maintenance photo uploads
  private handleMaintenancePhoto(socket: any, data: any) {
    const { maintenanceId, photoUrl, description } = data;
    const user = socket.data.user;

    const photoData = {
      maintenanceId,
      photoUrl,
      description,
      uploadedBy: user.id,
      uploadedByName: `${user.firstName} ${user.lastName}`,
      timestamp: new Date().toISOString()
    };

    // Broadcast to all relevant users
    this.io.to('role:ADMIN').to('role:MANAGER').emit('maintenance:photo:uploaded', photoData);
  }

  // Send notification to specific user
  public sendNotification(userId: string, notification: any) {
    this.io.to(`user:${userId}`).emit('notification', {
      ...notification,
      timestamp: new Date().toISOString()
    });
  }

  // Send notification to role-based users
  public sendRoleNotification(role: string, notification: any) {
    this.io.to(`role:${role}`).emit('notification', {
      ...notification,
      timestamp: new Date().toISOString()
    });
  }

  // Broadcast system-wide notification
  public broadcastNotification(notification: any) {
    this.io.emit('notification', {
      ...notification,
      timestamp: new Date().toISOString()
    });
  }

  // Get connected users count
  public getConnectedUsersCount(): number {
    return this.io.engine.clientsCount;
  }

  // Get server instance
  public getIO(): SocketIOServer {
    return this.io;
  }
}

// Client-side WebSocket hook
export const useWebSocket = () => {
  const connect = (token: string) => {
    if (typeof window !== 'undefined') {
      const socket = require('socket.io-client')(
        process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3000',
        {
          auth: { token }
        }
      );

      socket.on('connect', () => {
        console.log('Connected to WebSocket server');
      });

      socket.on('disconnect', () => {
        console.log('Disconnected from WebSocket server');
      });

      return socket;
    }
    return null;
  };

  return { connect };
}; 