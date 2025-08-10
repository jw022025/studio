
import * as React from 'react';
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
  Section,
  Hr,
} from "@react-email/components";

interface ContactFormEmailProps {
  senderName: string;
  senderEmail: string;
  message: string;
}

const ContactFormEmail: React.FC<Readonly<ContactFormEmailProps>> = ({
  senderName,
  senderEmail,
  message,
}) => (
  <Html>
    <Head />
    <Preview>New Message from Aigenix Solutions Contact Form</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={heading}>New Contact Form Submission</Heading>
        <Section>
          <Text style={paragraph}>You've received a new message from your website's contact form.</Text>
          <Hr style={hr} />
          <Text style={label}>From:</Text>
          <Text style={text}>{senderName}</Text>
          <Text style={label}>Email:</Text>
          <Text style={text}>{senderEmail}</Text>
          <Text style={label}>Message:</Text>
          <Text style={text}>{message}</Text>
          <Hr style={hr} />
        </Section>
      </Container>
    </Body>
  </Html>
);

export default ContactFormEmail;

const main = {
  backgroundColor: '#f6f9fc',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
  border: '1px solid #f0f0f0',
  borderRadius: '4px',
};

const heading = {
  fontSize: '24px',
  letterSpacing: '-0.5px',
  lineHeight: '1.3',
  fontWeight: '400',
  color: '#484848',
  padding: '0 40px',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '26px',
  color: '#525f7f',
  padding: '0 40px',
};

const label = {
  fontSize: '14px',
  color: '#525f7f',
  padding: '0 40px',
  marginBottom: '0px',
  marginTop: '10px'
}

const text = {
    ...paragraph,
    padding: '0 40px',
    marginTop: '5px'
}

const hr = {
  borderColor: '#e6ebf1',
  margin: '20px 0',
};
