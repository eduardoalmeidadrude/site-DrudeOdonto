// Importando o cliente do Supabase via CDN
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'


const supabaseUrl = 'https://vkfmxapivnxhgvyyyibe.supabase.co'; // Ex: https://xyz.supabase.co
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZrZm14YXBpdm54aGd2eXl5aWJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzOTY5MzMsImV4cCI6MjA3ODk3MjkzM30.xOXJKJz2IV_PJJ2Qy9PDXOgjPs18r10hXQrw_XqaPzA';     // A chave pública (anon public)

const supabase = createClient(supabaseUrl, supabaseKey);

// ------------------------------------------------------------------
// Lógica do Formulário
// ------------------------------------------------------------------
const contactForm = document.getElementById('contact-form');
const feedbackDiv = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Feedback visual (Botão mudando para "Enviando...")
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = "Enviando...";
        submitBtn.disabled = true;

        try {
            // Coletando os dados
            const formData = {
                nome: document.getElementById('name').value,
                email: document.getElementById('email').value,
                telefone: document.getElementById('phone').value,
                assunto: document.getElementById('subject').value,
                preferencia: document.querySelector('input[name="contact-preference"]:checked').value,
                mensagem: document.getElementById('message').value,
                // Opcional: status inicial
                status: 'nova'
            };

            // Inserindo na tabela que criamos no passo anterior
            const { data, error } = await supabase
                .from('mensagens_contato')
                .insert([ formData ])
                .select();

            if (error) throw error;

            showFeedback("Mensagem enviada com sucesso! Entraremos em contato em breve.", "success");
            contactForm.reset();

        } catch (error) {
            console.error("Erro ao salvar no Supabase:", error);
            showFeedback("Erro ao enviar. Verifique sua conexão e tente novamente.", "error");
        } finally {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }
    });
}

function showFeedback(message, type) {
    if (!feedbackDiv) return;
    feedbackDiv.innerText = message;
    feedbackDiv.className = 'form-feedback ' + type; 
    feedbackDiv.style.display = 'block';
    setTimeout(() => {
        feedbackDiv.style.display = 'none';
    }, 5000);
}