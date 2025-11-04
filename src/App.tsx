
import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import Header from './components/Header';
import ChatPanel from './components/ChatPanel';
import PreviewPanel from './components/PreviewPanel';
import ToolsPanel from './components/ToolsPanel';
import { 
    // Old generic icons are replaced by specific ones
    WhatsAppIcon, TelegramIcon, N8nIcon, SlackIcon, GmailIcon, GoogleCalendarIcon, GoogleSheetsIcon, DiscordIcon, NotionIcon, StripeIcon, TwilioIcon, SendGridIcon, AirtableIcon, HubSpotIcon, SalesforceIcon, JiraIcon, TrelloIcon, GitHubIcon, OpenAIIcon, StabilityAIIcon, ReplicateIcon, MakeIcon, ZapierIcon, ShopifyIcon, IntercomIcon, CalendlyIcon, MailchimpIcon, ZendeskIcon, DropboxIcon, GoogleDriveIcon, FigmaIcon, AsanaIcon, MondayIcon, WordPressIcon, WebflowIcon, TypeformIcon, ZoomIcon, MicrosoftTeamsIcon, OutlookIcon, PipedriveIcon, FreshdeskIcon, ClickUpIcon, MiroIcon, ConfluenceIcon, DatadogIcon, SentryIcon, VercelIcon, NetlifyIcon, FirebaseIcon, SupabaseIcon, MongoDBIcon, PostgreSQLIcon, AWSIcon, GoogleCloudIcon, CloudflareIcon
} from './components/icons';

export type ToolAction = {
  id: string;
  description: string;
  config?: {
    type: 'text' | 'password';
    label: string;
  };
};

export type Tool = {
  id: string;
  name: string;
  description: string;
  logo: React.FC<{ className?: string }>;
  category: string;
  connectionType: 'api' | 'webhook';
  actions: ToolAction[];
  documentation?: string;
};

// Master list of available tools
// FIX: Cast the array to any[] to resolve a complex type inference issue where 'connectionType' was being incorrectly widened to 'string'.
export const toolsData: Tool[] = ([
    // Communication
    { id: 'whatsapp', name: 'WhatsApp', description: 'Send and receive messages via WhatsApp Business API.', logo: WhatsAppIcon, category: 'Communication', connectionType: 'api', actions: [
        { id: 'send_message', description: 'Send a message to a number' },
        { id: 'send_template_message', description: 'Send a pre-approved template message' },
    ], documentation: "Requires a WhatsApp Business Account and API access through a provider like Meta's Cloud API or Twilio." },
    { id: 'telegram', name: 'Telegram', description: 'Integrate with Telegram bots for messaging and automation.', logo: TelegramIcon, category: 'Communication', connectionType: 'api', actions: [
        { id: 'send_message', description: 'Send a message to a chat ID' },
        { id: 'get_updates', description: 'Get new messages from the bot' },
    ], documentation: "Create a bot using the BotFather on Telegram to get your API token." },
    { id: 'slack', name: 'Slack', description: 'Send messages and notifications to Slack channels or users.', logo: SlackIcon, category: 'Communication', connectionType: 'webhook', actions: [
        { id: 'send_channel_message', description: 'Send a message to a channel' },
        { id: 'send_dm', description: 'Send a direct message to a user' },
    ], documentation: "Create an Incoming Webhook for a specific channel in your Slack App settings." },
    { id: 'gmail', name: 'Gmail', description: 'Read, send, and manage emails from a Gmail account.', logo: GmailIcon, category: 'Communication', connectionType: 'api', actions: [
        { id: 'send_email', description: 'Send a new email' },
        { id: 'read_latest_email', description: 'Read the latest unread email from inbox' },
    ], documentation: "Requires OAuth 2.0 authentication. Set up credentials in the Google Cloud Console for the Gmail API." },
    { id: 'discord', name: 'Discord', description: 'Interact with Discord servers, channels, and users.', logo: DiscordIcon, category: 'Communication', connectionType: 'webhook', actions: [
        { id: 'send_message', description: 'Send a message to a channel' },
        { id: 'manage_roles', description: 'Assign or remove a role from a user (requires bot)' },
    ], documentation: "For simple messages, create a Webhook in your Discord server settings. For more actions, you need to create a Discord Bot." },
    { id: 'twilio', name: 'Twilio', description: 'Send SMS, make calls, and manage communications.', logo: TwilioIcon, category: 'Communication', connectionType: 'api', actions: [
        { id: 'send_sms', description: 'Send an SMS message' },
        { id: 'make_call', description: 'Initiate a voice call' },
    ], documentation: "Get your Account SID and Auth Token from your Twilio Console dashboard." },
    { id: 'sendgrid', name: 'SendGrid', description: 'Send marketing and transactional emails.', logo: SendGridIcon, category: 'Communication', connectionType: 'api', actions: [
         { id: 'send_transactional_email', description: 'Send a transactional email using a template' },
         { id: 'add_contact_to_list', description: 'Add a contact to a marketing list' }
    ], documentation: "Create an API key in your SendGrid dashboard under Settings -> API Keys." },
     { id: 'mailchimp', name: 'Mailchimp', description: 'Manage email campaigns and marketing lists.', logo: MailchimpIcon, category: 'Communication', connectionType: 'api', actions: [
        { id: 'add_subscriber', description: 'Add a new subscriber to a list' },
        { id: 'send_campaign', description: 'Send a new email campaign' }
    ], documentation: "Generate an API key in your Mailchimp account under Account > Extras > API Keys." },
    { id: 'zoom', name: 'Zoom', description: 'Create and manage Zoom meetings and webinars.', logo: ZoomIcon, category: 'Communication', connectionType: 'api', actions: [
        { id: 'create_meeting', description: 'Schedule a new meeting' },
        { id: 'get_meeting_recordings', description: 'List recordings for a meeting' }
    ], documentation: "Create a JWT or OAuth app on the Zoom App Marketplace to get API credentials." },
    { id: 'microsoft_teams', name: 'Microsoft Teams', description: 'Send messages to channels and manage teams.', logo: MicrosoftTeamsIcon, category: 'Communication', connectionType: 'webhook', actions: [
        { id: 'send_channel_message', description: 'Post a message to a specific channel' }
    ], documentation: "Create an Incoming Webhook connector for a channel in your Microsoft Teams settings." },
    { id: 'outlook', name: 'Microsoft Outlook', description: 'Manage emails, calendars, and contacts.', logo: OutlookIcon, category: 'Communication', connectionType: 'api', actions: [
        { id: 'send_email', description: 'Send an email from your account' },
        { id: 'create_calendar_event', description: 'Create a new event in your calendar' }
    ], documentation: "Requires OAuth 2.0 authentication via the Microsoft Graph API. Register an app in Azure Active Directory." },
    
    // Productivity
    { id: 'google_calendar', name: 'Google Calendar', description: 'Create and manage calendar events.', logo: GoogleCalendarIcon, category: 'Productivity', connectionType: 'api', actions: [
        { id: 'create_event', description: 'Create a new calendar event with attendees' },
        { id: 'find_available_time', description: 'Find an available time slot for a group' },
    ], documentation: "Requires OAuth 2.0 authentication. Enable the Google Calendar API in the Google Cloud Console." },
    { id: 'google_sheets', name: 'Google Sheets', description: 'Read and write data to Google Sheets.', logo: GoogleSheetsIcon, category: 'Productivity', connectionType: 'api', actions: [
        { id: 'add_row', description: 'Add a new row to a sheet' },
        { id: 'get_cell_value', description: 'Read a value from a specific cell (e.g., A1)' },
    ], documentation: "Requires OAuth 2.0 authentication. Enable the Google Sheets API in the Google Cloud Console." },
    { id: 'notion', name: 'Notion', description: 'Create and manage pages, databases, and blocks.', logo: NotionIcon, category: 'Productivity', connectionType: 'api', actions: [
        { id: 'create_page', description: 'Create a new page inside another page or database' },
        { id: 'add_db_entry', description: 'Add an entry to a database' },
    ], documentation: "Create an internal integration in your Notion workspace to get an API token. Share specific pages/databases with your integration." },
    { id: 'airtable', name: 'Airtable', description: 'Connect to your Airtable bases and tables.', logo: AirtableIcon, category: 'Productivity', connectionType: 'api', actions: [
        { id: 'create_record', description: 'Create a new record in a table' },
        { id: 'find_record', description: 'Find a record based on a formula' },
    ], documentation: "Your API key can be found on your Airtable account page. You'll also need the Base ID and Table name." },
    { id: 'calendly', name: 'Calendly', description: 'Schedule meetings and manage events.', logo: CalendlyIcon, category: 'Productivity', connectionType: 'api', actions: [
        { id: 'create_scheduling_link', description: 'Create a single-use scheduling link' },
        { id: 'get_event_details', description: 'Get details for a scheduled event' }
    ], documentation: "Create a Personal Access Token in your Calendly account settings under 'Integrations'." },
    { id: 'typeform', name: 'Typeform', description: 'Create forms and access response data.', logo: TypeformIcon, category: 'Productivity', connectionType: 'api', actions: [
        { id: 'get_responses', description: 'Retrieve responses from a specific form' }
    ], documentation: "Generate a Personal Access Token in your Typeform account settings." },
    { id: 'miro', name: 'Miro', description: 'Create and manage collaborative online whiteboards.', logo: MiroIcon, category: 'Productivity', connectionType: 'api', actions: [
        { id: 'create_board', description: 'Create a new Miro board' },
        { id: 'add_sticky_note', description: 'Add a sticky note to a board' }
    ], documentation: "Create a developer app in your Miro profile settings to get API credentials via OAuth 2.0." },
    { id: 'confluence', name: 'Confluence', description: 'Create and manage team documentation.', logo: ConfluenceIcon, category: 'Productivity', connectionType: 'api', actions: [
        { id: 'create_page', description: 'Create a new page in a space' },
        { id: 'update_page', description: 'Update the content of an existing page' }
    ], documentation: "Create an API token from your Atlassian account security settings." },

    // Automation
    { id: 'n8n', name: 'n8n.io', description: 'Connect to n8n workflows for complex automations.', logo: N8nIcon, category: 'Automation', connectionType: 'webhook', actions: [
        { id: 'trigger_workflow', description: 'Trigger a workflow with a payload', config: { type: 'text', label: 'Webhook URL part' } },
    ], documentation: "Use the Webhook node in your n8n workflow to get the URL. The URL is unique to the workflow." },
    { id: 'make', name: 'Make (Integromat)', description: 'Trigger and connect to Make scenarios.', logo: MakeIcon, category: 'Automation', connectionType: 'webhook', actions: [
        { id: 'trigger_scenario', description: 'Trigger a scenario with a data payload' }
    ], documentation: "Use the 'Webhooks' app in Make to create a custom webhook URL for your scenario." },
    { id: 'zapier', name: 'Zapier', description: 'Connect to Zapier workflows for automation.', logo: ZapierIcon, category: 'Automation', connectionType: 'webhook', actions: [
        { id: 'trigger_zap', description: 'Trigger a Zap with a data payload' }
    ], documentation: "Use the 'Webhooks by Zapier' trigger to get a custom webhook URL for your Zap." },
    
    // CRM & Sales
    { id: 'hubspot', name: 'HubSpot', description: 'Manage CRM contacts, deals, and marketing.', logo: HubSpotIcon, category: 'CRM & Sales', connectionType: 'api', actions: [
        { id: 'create_contact', description: 'Create a new contact' },
        { id: 'create_deal', description: 'Create a new deal' }
    ], documentation: "Create a private app in your HubSpot developer account to get an access token." },
    { id: 'salesforce', name: 'Salesforce', description: 'Integrate with Salesforce CRM data and actions.', logo: SalesforceIcon, category: 'CRM & Sales', connectionType: 'api', actions: [
        { id: 'create_lead', description: 'Create a new lead' },
        { id: 'run_soql_query', description: 'Run a Salesforce Object Query Language query' }
    ], documentation: "Requires setting up a Connected App in Salesforce to handle OAuth 2.0 authentication." },
    { id: 'intercom', name: 'Intercom', description: 'Manage customer conversations and data.', logo: IntercomIcon, category: 'CRM & Sales', connectionType: 'api', actions: [
        { id: 'create_conversation', description: 'Start a new conversation with a user' },
        { id: 'tag_user', description: 'Add a tag to a user or lead' }
    ], documentation: "Get your access token from the Intercom Developer Hub." },
    { id: 'pipedrive', name: 'Pipedrive', description: 'Manage sales pipelines, deals, and contacts.', logo: PipedriveIcon, category: 'CRM & Sales', connectionType: 'api', actions: [
        { id: 'create_deal', description: 'Add a new deal to a pipeline' },
        { id: 'find_person', description: 'Find a person by email or name' }
    ], documentation: "Find your personal API token under Settings > Personal preferences > API." },
    
    // Customer Support
    { id: 'zendesk', name: 'Zendesk', description: 'Manage support tickets and customer interactions.', logo: ZendeskIcon, category: 'Customer Support', connectionType: 'api', actions: [
        { id: 'create_ticket', description: 'Create a new support ticket' },
        { id: 'get_ticket_status', description: 'Check the status of an existing ticket' }
    ], documentation: "Enable API access in your Zendesk Admin Center under Apps and integrations > APIs > Zendesk API." },
    { id: 'freshdesk', name: 'Freshdesk', description: 'Provide customer support with tickets and solutions.', logo: FreshdeskIcon, category: 'Customer Support', connectionType: 'api', actions: [
        { id: 'create_ticket', description: 'Create a new support ticket' },
        { id: 'search_contacts', description: 'Search for contacts' }
    ], documentation: "Find your API key in your Freshdesk profile settings." },

    // Project Management
    { id: 'jira', name: 'Jira', description: 'Create and manage issues in Jira.', logo: JiraIcon, category: 'Project Management', connectionType: 'api', actions: [
        { id: 'create_issue', description: 'Create a new issue in a project' },
        { id: 'transition_issue', description: 'Change the status of an issue (e.g., "In Progress" to "Done")' }
    ], documentation: "Create an API token from your Atlassian account security settings. You'll also need your Jira domain and email." },
    { id: 'trello', name: 'Trello', description: 'Manage Trello boards, lists, and cards.', logo: TrelloIcon, category: 'Project Management', connectionType: 'api', actions: [
        { id: 'create_card', description: 'Create a new card on a list' },
        { id: 'move_card', description: 'Move a card to a different list' },
    ], documentation: "Get your API key from trello.com/app-key. You'll also need to generate a token." },
    { id: 'asana', name: 'Asana', description: 'Manage team projects and tasks.', logo: AsanaIcon, category: 'Project Management', connectionType: 'api', actions: [
        { id: 'create_task', description: 'Create a new task in a project' },
        { id: 'find_tasks', description: 'Find tasks for an assignee' }
    ], documentation: "Create a Personal Access Token (PAT) from the Developer App Console in your Asana settings." },
    { id: 'monday', name: 'Monday.com', description: 'Manage teamwork and workflows.', logo: MondayIcon, category: 'Project Management', connectionType: 'api', actions: [
        { id: 'create_item', description: 'Create a new item on a board' },
        { id: 'list_board_items', description: 'List all items from a board' }
    ], documentation: "Generate a Personal API Token in the 'Developers' section of your monday.com avatar menu." },
    { id: 'clickup', name: 'ClickUp', description: 'All-in-one suite to manage projects, docs, and goals.', logo: ClickUpIcon, category: 'Project Management', connectionType: 'api', actions: [
        { id: 'create_task', description: 'Create a new task in a list' },
        { id: 'get_teams', description: 'Get a list of teams (workspaces)' }
    ], documentation: "Generate an API token in your personal settings under 'My Settings' > 'Apps'." },

    // Developer Tools
    { id: 'github', name: 'GitHub', description: 'Interact with repositories, issues, and pull requests.', logo: GitHubIcon, category: 'Developer Tools', connectionType: 'api', actions: [
        { id: 'create_issue', description: 'Create a new issue in a repository' },
        { id: 'list_prs', description: 'List pull requests for a repository' }
    ], documentation: "Create a Personal Access Token (PAT) in your GitHub developer settings." },
    { id: 'replicate', name: 'Replicate', description: 'Run machine learning models via API.', logo: ReplicateIcon, category: 'Developer Tools', connectionType: 'api', actions: [
        { id: 'run_model', description: 'Run a specific model with inputs', config: { type: 'text', label: 'Model Version ID' } }
    ], documentation: "Your API token can be found in your Replicate account settings." },
    { id: 'figma', name: 'Figma', description: 'Access and manage Figma files and components.', logo: FigmaIcon, category: 'Developer Tools', connectionType: 'api', actions: [
        { id: 'get_file_components', description: 'Get a list of components from a Figma file' },
        { id: 'get_image_fills', description: 'Get image fills from a file' }
    ], documentation: "Generate a new personal access token from your account settings in Figma." },
    { id: 'datadog', name: 'Datadog', description: 'Monitor servers, databases, tools, and services.', logo: DatadogIcon, category: 'Developer Tools', connectionType: 'api', actions: [
        { id: 'submit_metric', description: 'Submit a new metric data point' },
        { id: 'post_event', description: 'Post an event to the event stream' }
    ], documentation: "Create an API key and an Application key in your Datadog organization settings." },
    { id: 'sentry', name: 'Sentry', description: 'Error tracking and performance monitoring.', logo: SentryIcon, category: 'Developer Tools', connectionType: 'api', actions: [
        { id: 'list_projects', description: 'List all projects for your organization' },
        { id: 'list_project_issues', description: 'List issues for a specific project' }
    ], documentation: "Create an internal integration to generate an auth token at Organization Settings > Developer Settings." },
    { id: 'vercel', name: 'Vercel', description: 'Deploy websites and manage hosting projects.', logo: VercelIcon, category: 'Developer Tools', connectionType: 'api', actions: [
        { id: 'list_deployments', description: 'List all deployments for a project' },
        { id: 'trigger_deployment', description: 'Create a new deployment for a Git repository' }
    ], documentation: "Create an Access Token from your Vercel account settings under the 'Tokens' tab." },
    { id: 'netlify', name: 'Netlify', description: 'Build, deploy, and manage modern web projects.', logo: NetlifyIcon, category: 'Developer Tools', connectionType: 'api', actions: [
        { id: 'list_sites', description: 'List all sites you have access to' },
        { id: 'trigger_build', description: 'Trigger a new build for a site' }
    ], documentation: "Generate a Personal Access Token under User Settings > Applications > Personal access tokens." },
     { id: 'cloudflare', name: 'Cloudflare', description: 'Manage DNS, CDN, and other web services.', logo: CloudflareIcon, category: 'Developer Tools', connectionType: 'api', actions: [
        { id: 'list_dns_records', description: 'List DNS records for a zone' },
        { id: 'purge_cache', description: 'Purge the cache for a zone' }
    ], documentation: "Create an API Token from your Cloudflare profile under 'API Tokens'." },
    
    // AI / LLM
    { id: 'openai', name: 'OpenAI', description: 'Access GPT models for advanced text generation.', logo: OpenAIIcon, category: 'AI / LLM', connectionType: 'api', actions: [
        { id: 'get_completion', description: 'Get a text completion from a model (e.g., gpt-4)' },
        { id: 'generate_image', description: 'Generate an image using DALL-E' }
    ], documentation: "Your API key is available in your OpenAI account dashboard." },
    { id: 'stabilityai', name: 'Stability AI', description: 'Generate images with Stable Diffusion models.', logo: StabilityAIIcon, category: 'AI / LLM', connectionType: 'api', actions: [
        { id: 'generate_image', description: 'Generate an image from a text prompt (text-to-image)' },
    ], documentation: "Sign up and get your API key from the Stability AI developer platform." },
    
    // Finance & E-commerce
    { id: 'stripe', name: 'Stripe', description: 'Process payments and manage subscriptions.', logo: StripeIcon, category: 'Finance & E-commerce', connectionType: 'api', actions: [
        { id: 'create_payment_link', description: 'Create a new payment link for a product' },
        { id: 'refund_payment', description: 'Refund a previous payment by ID' },
    ], documentation: "Find your API keys in the Stripe Dashboard under the Developers section." },
    { id: 'shopify', name: 'Shopify', description: 'Manage products, orders, and customers.', logo: ShopifyIcon, category: 'Finance & E-commerce', connectionType: 'api', actions: [
        { id: 'find_product', description: 'Find a product by name' },
        { id: 'get_order_details', description: 'Get details for a specific order' },
    ], documentation: "Create a custom app in your Shopify admin panel to get API credentials." },
    
    // File Storage
    { id: 'dropbox', name: 'Dropbox', description: 'Manage files and folders in your Dropbox.', logo: DropboxIcon, category: 'File Storage', connectionType: 'api', actions: [
        { id: 'upload_file', description: 'Upload a file to a specific path' },
        { id: 'list_folder_contents', description: 'List contents of a folder' }
    ], documentation: "Create an app in the Dropbox App Console to get an access token." },
    { id: 'google_drive', name: 'Google Drive', description: 'Manage files, folders, and documents.', logo: GoogleDriveIcon, category: 'File Storage', connectionType: 'api', actions: [
        { id: 'upload_file', description: 'Upload a new file' },
        { id: 'search_files', description: 'Search for files by name or content' }
    ], documentation: "Requires OAuth 2.0 authentication. Enable the Google Drive API in the Google Cloud Console." },
    
    // Databases
    { id: 'firebase', name: 'Firebase', description: 'Interact with Firestore databases and other Firebase services.', logo: FirebaseIcon, category: 'Databases', connectionType: 'api', actions: [
        { id: 'get_document', description: 'Retrieve a document from Firestore' },
        { id: 'add_document', description: 'Add a new document to a collection' }
    ], documentation: "Set up a Firebase project and get your configuration credentials from the project settings." },
    { id: 'supabase', name: 'Supabase', description: 'Interact with your Supabase database and services.', logo: SupabaseIcon, category: 'Databases', connectionType: 'api', actions: [
        { id: 'select_data', description: 'Select data from a table' },
        { id: 'insert_data', description: 'Insert a new row into a table' }
    ], documentation: "Find your Project URL and anon/service role keys in your Supabase project's API settings." },
    { id: 'mongodb', name: 'MongoDB', description: 'Connect to MongoDB Atlas for database operations.', logo: MongoDBIcon, category: 'Databases', connectionType: 'api', actions: [
        { id: 'find_document', description: 'Find a document in a collection' },
        { id: 'insert_document', description: 'Insert a new document' }
    ], documentation: "Use the MongoDB Atlas Data API. Create an API key in your Atlas project settings." },
    { id: 'postgresql', name: 'PostgreSQL', description: 'Run queries on a PostgreSQL database.', logo: PostgreSQLIcon, category: 'Databases', connectionType: 'api', actions: [
        { id: 'run_query', description: 'Execute a custom SQL query' }
    ], documentation: "Requires direct database connection credentials. Often used with a backend proxy for security." },
    
    // Cloud Services
    { id: 'aws_s3', name: 'AWS S3', description: 'Manage files in Amazon S3 buckets.', logo: AWSIcon, category: 'Cloud Services', connectionType: 'api', actions: [
        { id: 'upload_object', description: 'Upload a file to an S3 bucket' },
        { id: 'list_objects', description: 'List files in an S3 bucket' }
    ], documentation: "Requires AWS IAM credentials (Access Key ID and Secret Access Key) with S3 permissions." },
    { id: 'google_cloud_storage', name: 'Google Cloud Storage', description: 'Manage files in GCS buckets.', logo: GoogleCloudIcon, category: 'Cloud Services', connectionType: 'api', actions: [
        { id: 'upload_object', description: 'Upload a file to a bucket' },
        { id: 'list_objects', description: 'List files in a bucket' }
    ], documentation: "Requires a service account key with appropriate permissions for Cloud Storage. Get it from the Google Cloud Console." },

    // Web Tools
    { id: 'wordpress', name: 'WordPress', description: 'Manage content on a WordPress site.', logo: WordPressIcon, category: 'Web Tools', connectionType: 'api', actions: [
        { id: 'create_post', description: 'Create a new blog post' },
        { id: 'list_users', description: 'List all users on the site' }
    ], documentation: "Use the WordPress REST API. Application Passwords plugin is recommended for authentication." },
    { id: 'webflow', name: 'Webflow', description: 'Manage CMS items and site data.', logo: WebflowIcon, category: 'Web Tools', connectionType: 'api', actions: [
        { id: 'create_cms_item', description: 'Create a new item in a CMS collection' },
        { id: 'list_cms_items', description: 'List all items from a collection' }
    ], documentation: "Generate an API token from your Webflow project settings under the 'Integrations' tab." },
] as any[]).sort((a, b) => a.name.localeCompare(b.name));


export type ActiveTab = 'agent' | 'code' | 'analytics' | 'memory' | 'access' | 'monetization';
export type AppView = 'builder' | 'tools';

export type ConfirmationStatus = 'pending' | 'approved' | 'cancelled' | 'executing';

export type Message = {
  id: number;
  author: 'user' | 'hesper';
  content: string; // Raw string content
  // Optional properties for confirmation cards
  isConfirmation?: boolean;
  plan?: string;
  htmlCode?: string;
  tools?: string[]; // Array of tool IDs
  completionMessage?: string;
  confirmationStatus?: ConfirmationStatus;
  isCollapsed?: boolean;
};

export interface AgentVersion {
  ui: string;
  tools: string[];
}

// Add local type definition for Content, which is part of the request but not an exported type
type Content = {
    role: string;
    parts: { text: string }[];
};

// Initial placeholder for the agent playground
const initialAgentUI = `
<!DOCTYPE html>
<html>
<head>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');
    body { 
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; 
      background-color: #111111; 
      color: #a1a1aa; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      height: 100vh; 
      margin: 0;
      text-align: center;
    }
    .container {
      border: 1px solid #3f3f46;
      border-radius: 16px;
      padding: 40px;
      background-color: #18181b;
      max-width: 500px;
    }
    h1 {
      color: #e4e4e7;
      font-size: 1.5rem;
      font-weight: 500;
      margin-top: 0;
      margin-bottom: 12px;
    }
    p {
      margin: 0;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Awaiting Your Command</h1>
    <p>Kickstart building on Hesper with a request to create an AI agent. For example: "Build a research assistant with web scraping capabilities."</p>
  </div>
</body>
</html>
`;

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('agent');
  const [currentView, setCurrentView] = useState<AppView>('builder');
  const [version, setVersion] = useState(0);
  const [agentVersions, setAgentVersions] = useState<AgentVersion[]>([{ ui: initialAgentUI, tools: [] }]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
        const initialMessage: Message = {
            id: 1,
            author: 'hesper',
            content: "Hello! I'm Hesper, your conversational AI agent architect.\nWe can chat to brainstorm ideas, or you can tell me what you'd like to build directly.\n\nFor example: \"Build a customer support agent with a tool to search a knowledge base.\"",
          };
        setMessages([initialMessage]);
        setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const addNewAgentVersion = (ui: string, tools: string[]) => {
    const newVersions = [...agentVersions, { ui, tools }];
    setAgentVersions(newVersions);
    setVersion(newVersions.length - 1);
  };

  const updateAgentUI = (index: number, newCode: string) => {
    const newVersions = [...agentVersions];
    if (index >= 0 && index < newVersions.length) {
        newVersions[index].ui = newCode;
        setAgentVersions(newVersions);
    }
  };

  const handleSendMessage = async (prompt: string) => {
    if (!prompt.trim() || isLoading) return;

    const newUserMessage: Message = {
      id: Date.now(),
      author: 'user',
      content: prompt
    };

    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsLoading(true);
    
    const toolsListForPrompt = toolsData.map(t => ({
        id: t.id,
        name: t.name,
        description: t.description,
        actions: t.actions.map(a => a.description)
    }));
    
    const systemPrompt = `You are Hesper, an AI agent architect. Your goal is to help users design and build AI agents through natural conversation.

Your primary mode is conversational. Engage with the user, ask clarifying questions, and help them refine their vision.

IMPORTANT: Only when the user gives a clear and explicit command to "build", "create", "generate", or "make" an agent, should you switch to "build mode".

Your output MUST be a single JSON object. The structure depends on the mode:
- "Conversational Mode": { "type": "chat", "message": "Your conversational response here. Use markdown." }
- "Build Mode": {
  "type": "build",
  "plan": "A user-friendly summary of the UI and logical flow, formatted with markdown.",
  "htmlCode": "The complete, self-contained HTML for the agent UI.",
  "tools": ["An array of tool IDs that you have decided to use. This is optional."],
  "message": "A message explaining what you have completed after the build."
}

When in "Build Mode", analyze the user's request to see if it requires any external capabilities. Here is a list of available tools you can use:
${JSON.stringify(toolsListForPrompt, null, 2)}

If the agent needs any of these tools, include the corresponding tool 'id' in the "tools" array in your JSON response. Only include tools from this list. If no tools are needed, omit the "tools" field or provide an empty array.
`;

    const history: Content[] = updatedMessages.map(msg => ({
        role: msg.author === 'user' ? 'user' : 'model',
        parts: [{ text: msg.isConfirmation ? `(User was shown a build plan: "${msg.plan}")` : msg.content }]
    }));
    // Remove the latest user message from history, as it's passed as the new content
    history.pop();
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

      const response = await ai.models.generateContent({
        model: 'gemini-flash-lite-latest',
        contents: [...history, {role: 'user', parts: [{text: prompt}]}],
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING, description: "The type of response, either 'chat' or 'build'." },
              message: { type: Type.STRING, description: "The text content. For 'chat', it's the conversational response. For 'build', it's the post-build summary." },
              plan: { type: Type.STRING, description: "The pre-build confirmation plan, formatted with markdown. Only for 'build' type." },
              htmlCode: { type: Type.STRING, description: "The complete, self-contained HTML code. Only for 'build' type." },
              tools: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of tool IDs selected for the build from the provided list." },
            },
            required: ["type", "message"]
          }
        }
      });
      
      const jsonText = response.text.trim();
      const parsedResponse = JSON.parse(jsonText);
      
