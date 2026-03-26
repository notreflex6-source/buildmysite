<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>buildmyside Sign In</title>
    <link rel="stylesheet" href="styles.css?v=2">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Syncopate:wght@400;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        /* Specific Amazon Login Styles */
        body { background: #f3f3f3; font-family: 'Inter', sans-serif; }
        .auth-container { max-width: 350px; margin: 0 auto; padding-top: 20px; }
        .auth-logo { text-align: center; margin-bottom: 20px; cursor: pointer; }
        .auth-box { border: 1px solid #ddd; border-radius: 8px; padding: 20px 26px; margin-bottom: 20px; }
        .auth-box h1 { font-size: 1.7rem; font-weight: 400; margin-bottom: 15px; color: #111; }
        .auth-label { display: block; font-weight: 700; font-size: 0.85rem; padding-bottom: 4px; color: #111; }
        .auth-input { width: 100%; padding: 8px 10px; border: 1px solid #a6a6a6; border-radius: 3px; font-size: 1rem; outline: none; margin-bottom: 15px; box-shadow: 0 1px 2px rgba(0,0,0,0.1) inset; transition: border-color 0.2s, box-shadow 0.2s; box-sizing: border-box; }
        .auth-input:focus { border-color: #e77600; box-shadow: 0 0 3px 2px rgba(228,121,17,.5); }
        .btn-primary { background: #ffd814; border: 1px solid #fcd200; width: 100%; padding: 8px; border-radius: 8px; font-size: 0.9rem; color: #111; cursor: pointer; box-shadow: 0 2px 5px rgba(213,217,217,.5); font-weight: 400; margin-bottom: 15px; }
        .btn-primary:hover { background: #f7ca00; border-color: #f2c200; }
        .btn-secondary { background: #fff; border: 1px solid #d5d9d9; width: 100%; padding: 8px; border-radius: 8px; font-size: 0.9rem; color: #111; cursor: pointer; box-shadow: 0 2px 5px rgba(213,217,217,.5); font-weight: 400; transition: background 0.2s; }
        .btn-secondary:hover { background: #f7fafa; }
        .auth-divider { text-align: center; position: relative; margin: 25px 0 15px; }
        .auth-divider::before { content: ""; position: absolute; top: 50%; left: 0; width: 100%; height: 1px; background: #e7e7e7; z-index: 1; }
        .auth-divider span { position: relative; background: #fff; padding: 0 10px; font-size: 0.75rem; color: #767676; z-index: 2; }
        .legal-text { font-size: 0.75rem; line-height: 1.5; color: #111; margin-bottom: 20px; }
        .legal-text a { color: #007185; text-decoration: none; }
        .legal-text a:hover { color: #c45500; text-decoration: underline; }
        .auth-footer { text-align: center; margin-top: 30px; border-top: 1px solid #eee; padding-top: 25px; background: #f7fafa; font-size: 0.75rem; color: #565959; padding-bottom: 40px; }
        .auth-footer a { color: #007185; text-decoration: none; margin: 0 10px; }
        .auth-footer a:hover { color: #c45500; text-decoration: underline; }
        .hidden { display: none !important; }
        .auth-info-row { font-size:0.9rem; margin-bottom:15px; }
        .auth-info-row a { color:#007185; text-decoration:none; margin-left:5px; font-size:0.85rem;}
        .auth-info-row a:hover { color:#c45500; text-decoration:underline; }
    </style>
</head>
<body>
    <div class="auth-container">
        <div class="auth-logo" onclick="window.location.href='index.html'">
            <span style="font-size: 2rem; font-family: 'Outfit', sans-serif; font-weight: 800; color:#0F1111;">BUILDMYSIDE<span style="color:#FFD814; font-weight:400;">STORE</span></span>
        </div>
        
        <!-- Step 1: Email/Phone -->
        <div class="auth-box" id="step-email">
            <h1>Sign in</h1>
            <form onsubmit="goToPassword(event)">
                <label class="auth-label">Email or mobile phone number</label>
                <input type="text" id="login-email" class="auth-input" required>
                <button type="submit" class="btn-primary">Continue</button>
            </form>
            <p class="legal-text">By continuing, you agree to buildmyside's <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>.</p>
            <p class="legal-text" style="border-top: 1px solid #eee; padding-top:15px; margin-top:15px;"><a href="#"><i class="fa-solid fa-caret-right"></i> Need help?</a></p>
            
            <div class="auth-divider"><span>New to buildmyside?</span></div>
            <button type="button" class="btn-secondary" onclick="toggleAuthStep('step-register')">Create account</button>
        </div>

        <!-- Step 2: Password -->
        <div class="auth-box hidden" id="step-password">
            <h1>Sign in</h1>
            <div class="auth-info-row">
                <span id="display-email" style="font-weight:500;"></span> 
                <a href="#" onclick="toggleAuthStep('step-email')">Change</a>
            </div>
            <form onsubmit="handleLoginSubmit(event)">
                <div style="display:flex; justify-content:space-between; align-items:baseline;">
                    <label class="auth-label">Password</label>
                    <a href="#" style="font-size:0.85rem; color:#007185; text-decoration:none;">Forgot password?</a>
                </div>
                <input type="password" id="login-pass" class="auth-input" required>
                <button type="submit" class="btn-primary">Sign in</button>
                <div style="margin-top:10px; font-size:0.85rem;">
                    <input type="checkbox" id="keep-signed-in" style="vertical-align:middle; margin-right:5px;">
                    <label for="keep-signed-in">Keep me signed in.</label> <a href="#">Details</a>
                </div>
            </form>
        </div>

        <!-- Step 3: Registration Form -->
        <div class="auth-box hidden" id="step-register">
            <h1>Create account</h1>
            <form onsubmit="handleRegisterSubmit(event)">
                <label class="auth-label">Your name</label>
                <input type="text" id="reg-name" class="auth-input" placeholder="First and last name" required>
                
                <label class="auth-label">Mobile number or email</label>
                <input type="text" id="reg-email" class="auth-input" required>
                
                <label class="auth-label">Password</label>
                <input type="password" id="reg-pass" class="auth-input" placeholder="At least 6 characters" minlength="6" required>
                <div style="font-size:0.75rem; color:#111; margin-top:-10px; margin-bottom:15px;"><i class="fa-solid fa-circle-info" style="color:#007185;"></i> Passwords must be at least 6 characters.</div>
                
                <label class="auth-label">Password again</label>
                <input type="password" id="reg-pass2" class="auth-input" required>
                
                <button type="submit" class="btn-primary">Verify mobile number</button>
            </form>
            <p class="legal-text">By creating an account, you agree to buildmyside's <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>.</p>
            <div style="border-top:1px solid #eee; padding-top:15px; margin-top:20px;">
                <p style="font-size:0.85rem;">Already have an account? <a href="#" onclick="toggleAuthStep('step-email')">Sign in <i class="fa-solid fa-caret-right"></i></a></p>
                <p style="font-size:0.85rem;">Buying for work? <a href="#">Create a free business account <i class="fa-solid fa-caret-right"></i></a></p>
            </div>
        </div>

        <!-- Step 4: OTP Verification -->
        <div class="auth-box hidden" id="step-otp">
            <h1>Verify email address</h1>
            <p style="font-size:0.9rem; color:#111; line-height:1.4; margin-bottom:15px;">To verify your email, we've sent a One Time Password (OTP) to <strong><span id="display-reg-email"></span></strong> <a href="#" onclick="toggleAuthStep('step-register')" style="color:#007185; text-decoration:none; font-size:0.85rem;">(Change)</a></p>
            <form onsubmit="handleVerifyOTP(event)">
                <label class="auth-label" style="font-size:0.95rem;">Enter OTP</label>
                <input type="text" id="reg-otp" class="auth-input" required style="width:50%;">
                 <button type="submit" class="btn-primary">Create account</button>
            </form>
            <p style="font-size:0.85rem; margin-top:15px;"><a href="#" onclick="resendOTP(event)">Resend OTP</a></p>
        </div>
    </div>

    <div class="auth-footer">
        <div style="margin-bottom:10px;">
            <a href="#">Conditions of Use</a>
            <a href="#">Privacy Notice</a>
            <a href="#">Help</a>
        </div>
        <div>© 2026, buildmyside.com, Inc. or its affiliates</div>
    </div>

    <!-- Toast Notification -->
    <div id="toast" class="toast hidden">Action Successful!</div>

    <script src="script.js"></script>
</body>
</html>
