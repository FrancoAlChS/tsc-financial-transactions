# TSC Financial Transactions

Prueba técnica para el procesamiento de transacciones financieras.

## Arquitectura AWS (Serverless)

Para desplegar esta solución en AWS de forma 100% Serverless, escalable y segura, se propone la siguiente arquitectura:

### Diagrama de Arquitectura

![alt text](docs/image.png)

### Componentes Utilizados

1. **Amazon API Gateway**: Punto de entrada para las solicitudes HTTP. Gestiona la autenticación (vía Cognito o API Keys), el throttling y el enrutamiento hacia las funciones Lambda.
2. **AWS Lambda (Create Transaction)**: Función encargada de validar la entrada, persistir la transacción inicial en la base de datos y enviar un mensaje a la cola SQS para su procesamiento asíncrono.
3. **Amazon SQS (Simple Queue Service)**: Actúa como un búfer para desacoplar la creación de la transacción de su procesamiento. Permite manejar picos de tráfico y garantiza que ninguna transacción se pierda mediante políticas de reintentos y Dead Letter Queues (DLQ).
4. **AWS Lambda (Process Transaction)**: Función disparada por los mensajes en SQS. Realiza la lógica de negocio (validación de fraude, aprobación/rechazo), actualiza el estado en la base de datos y genera el recibo.
5. **Amazon DynamoDB**: Base de datos NoSQL altamente escalable y de baja latencia. Ideal para almacenar el estado de las transacciones (`id`, `status`, `amount`, `userId`, etc.).
6. **Amazon S3 (Simple Storage Service)**: Almacenamiento de objetos utilizado para guardar los recibos generados (en formato JSON o PDF). Ofrece durabilidad y disponibilidad excepcionales.
7. **AWS Secrets Manager**: Servicio para almacenar y gestionar de forma segura credenciales de base de datos, API keys de terceros o certificados. Las Lambdas recuperan estas credenciales en tiempo de ejecución, evitando exponerlas en variables de entorno o código fuente.

### Consideraciones de Seguridad y Escalabilidad

- **Seguridad**:
  - Uso de **IAM Roles** con el principio de "mínimo privilegio" para que cada Lambda solo acceda a los recursos necesarios (SQS, DynamoDB, S3, Secrets Manager).
  - Cifrado en reposo para DynamoDB y S3 utilizando **AWS KMS**. (Recomendado)
  - Validación de tokens JWT en API Gateway para asegurar que solo usuarios autenticados realicen transacciones.
- **Escalabilidad**:
  - La arquitectura es intrínsecamente elástica. Lambda y API Gateway escalan automáticamente según la demanda.
  - SQS permite suavizar cargas variables, procesando transacciones a un ritmo constante o escalando el número de Lambdas consumidoras si la cola crece.
