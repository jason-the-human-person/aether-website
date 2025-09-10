import { Server as SocketIOServer } from 'socket.io';
import { Server as HTTPServer } from 'http';
export interface SocketUser {
    id: string;
    email: string;
    role: string;
}
export declare class WebSocketServer {
    private io;
    constructor(server: HTTPServer);
    private setupMiddleware;
    private setupEventHandlers;
    private broadcastMaintenanceUpdate;
    private broadcastPaymentConfirmation;
    private handleChatMessage;
    private handleMaintenancePhoto;
    sendNotification(userId: string, notification: any): void;
    sendRoleNotification(role: string, notification: any): void;
    broadcastNotification(notification: any): void;
    getConnectedUsersCount(): number;
    getIO(): SocketIOServer;
}
export declare const useWebSocket: () => {
    connect: (token: string) => any;
};
//# sourceMappingURL=websocket.d.ts.map