# Pedido ao responsável do backend externo

## Contactos associados ao domínio anterior

O domínio anterior deixou de pertencer à Marisca. O frontend usa agora https://marisca.vercel.app e apresenta email público apenas quando VITE_CONTACT_EMAIL está configurado.

Há referências antigas nos seguintes ficheiros protegidos, que não foram alterados:

- `supabase/functions/send-order-confirmation/index.ts`: contacto no corpo do email e remetente. O responsável deve definir e validar um remetente autorizado e atualizar o contacto, sem inventar um endereço substituto.
- `supabase/migrations/20250925085206_f8c986db-64ce-4e37-8ab2-75dac36b50b7.sql`: referência histórica a uma conta administrativa. Avaliar com o responsável como tratar essa referência sem modificar indevidamente o histórico ou permissões.

Nenhuma migração, função, configuração de backend ou base de dados foi alterada nesta tarefa.