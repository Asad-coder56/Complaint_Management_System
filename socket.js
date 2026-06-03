const { Server } = require("socket.io");

let io;

const init = (server) => {
    io = new Server(server, {
        cors: {
            origin: "*", // Adjust in production
            methods: ["GET", "POST"]
        }
    });

    io.on("connection", (socket) => {
        // Join a general room for broadcasts
        socket.join("broadcast");

        socket.on("join", (userId) => {
            socket.join(userId);
            console.log(`User ${userId} joined their personal room`);
        });

        socket.on("join_department", (deptId) => {
            socket.join(`dept_${deptId}`);
            console.log(`Staff joined department room: dept_${deptId}`);
        });

        socket.on("disconnect", () => {
            // Clean up happens automatically by Socket.io
        });
    });

    return io;
};

const getIO = () => {
    if (!io) {
        throw new Error("Socket.io not initialized!");
    }
    return io;
};

// Messaging helpers
const notifyUser = (userId, data) => {
    if (io) {
        io.to(userId).emit("notification", data);
    }
};

const notifyDepartment = (deptId, data) => {
    if (io) {
        io.to(`dept_${deptId}`).emit("dept_notification", data);
    }
};

const broadcast = (data) => {
    if (io) {
        io.to("broadcast").emit("update", data);
    }
};

module.exports = { init, getIO, notifyUser, notifyDepartment, broadcast };
