-- Métodos de pagamento passam a ser pré-estabelecidos: cada usuário existente recebe o conjunto padrão.
INSERT INTO payment_methods (usuario_id, nome, tipo)
SELECT u.id, d.nome, d.tipo
FROM users u
CROSS JOIN (VALUES
  ('Pix', 'pix'),
  ('Dinheiro', 'dinheiro'),
  ('Cartão de crédito', 'credito'),
  ('Cartão de débito', 'debito'),
  ('Boleto', 'boleto'),
  ('Outro', 'outro')
) AS d(nome, tipo)
WHERE NOT EXISTS (
  SELECT 1 FROM payment_methods p WHERE p.usuario_id = u.id AND p.tipo = d.tipo
);
