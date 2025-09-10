import { Server as SocketIOServer } from 'socket.io';
import jwt from 'jsonwebtoken';
// Simple token verification function
function verifyToken(token) {
    try {
        return jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    }
    catch (error) {
        throw new Error('Invalid token');
    }
}
export class WebSocketServer {
    constructor(server) {
        this.io = new SocketIOServer(server, {
            cors: {
                origin: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
                methods: ["GET", "POST"]
            }
        });
        this.setupMiddleware();
        this.setupEventHandlers();
    }
    setupMiddleware() {
        this.io.use(async (socket, next) => {
            try {
                const token = socket.handshake.auth.token;
                if (!token) {
                    return next(new Error('Authentication error'));
                }
                const decoded = verifyToken(token);
                socket.data.user = decoded;
                next();
            }
            catch (error) {
                next(new Error('Authentication error'));
            }
        });
    }
    setupEventHandlers() {
        this.io.on('connection', (socket) => {
            const user = socket.data.user;
            console.log(`User ${user.email} connected`);
            // Join user to their role-based room
            socket.join(`role:${user.role}`);
            socket.join(`user:${user.id}`);
            // Handle maintenance updates
            socket.on('maintenance:update', (data) => {
                this.broadcastMaintenanceUpdate(data);
            });
            // Handle payment confirmations
            socket.on('payment:confirmed', (data) => {
                this.broadcastPaymentConfirmation(data);
            });
            // Handle chat messages
            socket.on('chat:message', (data) => {
                this.handleChatMessage(socket, data);
            });
            // Handle maintenance photo uploads
            socket.on('maintenance:photo', (data) => {
                this.handleMaintenancePhoto(socket, data);
            });
            socket.on('disconnect', () => {
                console.log(`User ${user.email} disconnected`);
            });
        });
    }
    // Broadcast maintenance updates to relevant users
    broadcastMaintenanceUpdate(data) {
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
    broadcastPaymentConfirmation(data) {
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
    handleChatMessage(socket, data) {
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
    handleMaintenancePhoto(socket, data) {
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
    sendNotification(userId, notification) {
        this.io.to(`user:${userId}`).emit('notification', {
            ...notification,
            timestamp: new Date().toISOString()
        });
    }
    // Send notification to role-based users
    sendRoleNotification(role, notification) {
        this.io.to(`role:${role}`).emit('notification', {
            ...notification,
            timestamp: new Date().toISOString()
        });
    }
    // Broadcast system-wide notification
    broadcastNotification(notification) {
        this.io.emit('notification', {
            ...notification,
            timestamp: new Date().toISOString()
        });
    }
    // Get connected users count
    getConnectedUsersCount() {
        return this.io.engine.clientsCount;
    }
    // Get server instance
    getIO() {
        return this.io;
    }
}
// Client-side WebSocket hook
export const useWebSocket = () => {
    const connect = (token) => {
        if (typeof window !== 'undefined') {
            const socket = require('socket.io-client')(process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3000', {
                auth: { token }
            });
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
