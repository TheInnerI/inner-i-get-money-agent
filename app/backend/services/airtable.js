const Airtable = require('airtable');
const apiKey = process.env.AIRTABLE_API_KEY;
const baseId = process.env.AIRTABLE_BASE_ID;
const isPlaceholder = !apiKey || apiKey.includes('***') || apiKey === 'pat...' || apiKey.length < 10;
const base = (!isPlaceholder && baseId)
  ? new Airtable({ apiKey }).base(baseId)
  : null;

const TABLES = {
  businesses: 'businesses',
  customers: 'customers',
  leads: 'leads',
  messages: 'messages',
  estimates: 'estimates',
  reviews: 'reviews',
  dailyBriefs: 'daily_briefs'
};

// All helpers with graceful mock fallback when no Airtable creds
async function createRecord(table, fields) {
  if (!base) { console.warn('[AIRTABLE] Mock createRecord', table, fields); return { id: 'recMock' + Date.now(), fields }; }
  const rec = await base(TABLES[table]).create([{ fields }]);
  return rec[0];
}

async function updateRecord(table, id, fields) {
  if (!base) { console.warn('[AIRTABLE] Mock updateRecord', table, id); return { id, fields }; }
  const rec = await base(TABLES[table]).update([{ id, fields }]);
  return rec[0];
}

async function findRecords(table, filterFormula, maxRecords = 100) {
  if (!base) { console.warn('[AIRTABLE] Mock findRecords', table); return []; }
  const records = [];
  await base(TABLES[table]).select({ filterByFormula: filterFormula, maxRecords }).eachPage(
    (pageRecords, fetchNextPage) => { records.push(...pageRecords); fetchNextPage(); }
  );
  return records.map(r => ({ id: r.id, ...r.fields }));
}

// Customer helpers
async function findCustomerByPhone(phone) {
  const records = await findRecords('customers', `{Phone} = '${phone}'`, 1);
  return records[0] || null;
}

async function createCustomer(fields) {
  return createRecord('customers', fields);
}

async function updateCustomerByPhone(phone, fields) {
  const customer = await findCustomerByPhone(phone);
  if (!customer) return null;
  return updateRecord('customers', customer.id, fields);
}

// Lead helpers
async function createLead(fields) {
  return createRecord('leads', fields);
}

async function updateLead(id, fields) {
  return updateRecord('leads', id, fields);
}

async function getLeads(filter) {
  const formula = filter || "Status != 'archived'";
  return findRecords('leads', formula);
}

async function getPendingLeads() {
  return findRecords('leads', "Status = 'pending_approval'");
}

// Message helpers
async function createMessage(fields) {
  return createRecord('messages', fields);
}

async function getMessages(filter) {
  const formula = filter || "Status != 'archived'";
  return findRecords('messages', formula);
}

async function getMessage(id) {
  const records = await findRecords('messages', `RECORD_ID() = '${id}'`, 1);
  return records[0] || null;
}

async function updateMessage(id, fields) {
  return updateRecord('messages', id, fields);
}

// Estimate helpers
async function createEstimate(fields) {
  return createRecord('estimates', fields);
}

async function updateEstimate(id, fields) {
  return updateRecord('estimates', id, fields);
}

async function getEstimates(filter) {
  const formula = filter || "Status = 'sent'";
  return findRecords('estimates', formula);
}

async function getPendingEstimates() {
  return findRecords('estimates', "Status = 'sent' AND {LastFollowUp} < DATEADD(NOW(), -1, 'days')");
}

// Review helpers
async function createReview(fields) {
  return createRecord('reviews', fields);
}

// Daily brief helpers
async function createDailyBrief(fields) {
  return createRecord('dailyBriefs', fields);
}

module.exports = {
  createRecord,
  updateRecord,
  findRecords,
  findCustomerByPhone,
  createCustomer,
  updateCustomerByPhone,
  createLead,
  updateLead,
  getLeads,
  getPendingLeads,
  createMessage,
  getMessages,
  getMessage,
  updateMessage,
  createEstimate,
  updateEstimate,
  getEstimates,
  getPendingEstimates,
  createReview,
  createDailyBrief
};
