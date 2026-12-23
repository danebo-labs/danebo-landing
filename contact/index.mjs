import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

const ses = new SESv2Client({});
const emailPattern = /^[a-z0-9.!#$%&'*+\/=?^_{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;

function reply(statusCode, data) {
    return {
        statusCode,
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify(data)
    };
}

function text(value) {
    return typeof value === 'string' ? value.trim() : '';
}

export const handler = async (event, context) => {
    if (event.requestContext?.http?.method !== 'POST') {
        return reply(405, { error: 'method_not_allowed' });
    }

    const rawBody = event.isBase64Encoded
        ? Buffer.from(event.body ?? '', 'base64').toString('utf8')
        : event.body ?? '';

    if (Buffer.byteLength(rawBody, 'utf8') > 16_384) {
        return reply(413, { error: 'message_too_large' });
    }

    let data;
    try {
        data = JSON.parse(rawBody);
    } catch {
        return reply(400, { error: 'invalid_json' });
    }

    const name = text(data?.name);
    const email = text(data?.email);
    const company = text(data?.company);
    const message = text(data?.message);
    const topic = text(data?.topic).replace(/\s+/g, ' ');

    // Hidden field: people never see it, so a value means a bot. Answer as usual and send nothing.
    if (text(data?.website)) {
        return reply(202, { ok: true });
    }

    if (!name || name.length > 120 ||
        email.length > 254 || !emailPattern.test(email) ||
        company.length > 160 || topic.length > 120 || !message || message.length > 4000) {
        return reply(400, { error: 'invalid_fields' });
    }

    try {
        await ses.send(new SendEmailCommand({
            FromEmailAddress: 'formularios@danebo.ai',
            Destination: { ToAddresses: ['contacto@danebo.ai'] },
            ReplyToAddresses: [email],
            Content: {
                Simple: {
                    Subject: {
                        Data: topic ? `Consulta desde danebo.ai: ${topic}` : 'Consulta desde danebo.ai',
                        Charset: 'UTF-8'
                    },
                    Body: {
                        Text: {
                            Data: [
                                `Nombre: ${name}`,
                                `Correo: ${email}`,
                                `Empresa: ${company || 'Sin indicar'}`,
                                `Tema: ${topic || 'Sin indicar'}`,
                                '',
                                message
                            ].join('\n'),
                            Charset: 'UTF-8'
                        }
                    }
                }
            }
        }));

        return reply(202, { ok: true });
    } catch (error) {
        console.error('SES send failed', {
            errorType: error.name,
            requestId: context.awsRequestId
        });
        return reply(502, { error: 'email_send_failed' });
    }
};