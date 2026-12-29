// --- MODULE 1: Auth Service (properly configured) ---

let authService = new NotificationService();

authService.sendNotification(
    new SimpleNotification("rakesh@gmail.com", "OTP", "Your OTP is 4821")
);
