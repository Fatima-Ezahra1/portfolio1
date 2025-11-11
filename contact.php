<?php
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $message = htmlspecialchars(trim($_POST["message"]));

    $to      = "tonemail@exemple.com";
    $subject = "Nouveau message via portfolio";
    $body    = "Email : $email\nMessage :\n$message";
    $headers = "From: $email";

    if (mail($to, $subject, $body, $headers)) {
        echo "Message envoyé !";
    } else {
        echo "Erreur lors de l'envoi.";
    }
}

?>