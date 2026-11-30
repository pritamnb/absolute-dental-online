<?php
// Patient signup handler for Hostinger (PHP). Emails each signup to the clinic.
header('Content-Type: application/json');

const TO_EMAIL = 'drprachiladdha@gmail.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) { $data = $_POST; }

// Honeypot: bots fill the hidden "website" field. Pretend success.
if (!empty($data['website'])) { echo json_encode(['ok' => true]); exit; }

$clean = fn($v, $max) => trim(mb_substr(str_replace(["\r", "\n"], ' ', (string)($v ?? '')), 0, $max));
$name  = $clean($data['name'] ?? '', 80);
$email = $clean($data['email'] ?? '', 120);
$phone = $clean($data['phone'] ?? '', 20);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter your name and a valid email.']);
    exit;
}

$host = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
$host = preg_replace('/[^a-z0-9.-]/i', '', $host);
$subject = 'New signup: ' . $name;
$body = "New patient signup from the website\n\n"
      . "Name:  $name\n"
      . "Email: $email\n"
      . "Phone: " . ($phone !== '' ? $phone : '(not given)') . "\n"
      . "Time:  " . gmdate('Y-m-d H:i') . " UTC\n\n"
      . "Reply to this email to contact the patient directly.\n";
$headers = "From: Absolute Dental Online <noreply@$host>\r\n"
         . "Reply-To: $name <$email>\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

if (!mail(TO_EMAIL, $subject, $body, $headers, "-fnoreply@$host")) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not send. Please message us on WhatsApp.']);
    exit;
}

echo json_encode(['ok' => true]);
