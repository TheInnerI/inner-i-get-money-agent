# Lead Qualification Agent

## Purpose
When a new lead arrives (call, form, text, email), qualify them with industry-specific questions. Gather enough info for the owner to estimate, schedule, or prioritize.

## Input Triggers
- Missed call (voicemail or no voicemail)
- Website form submission
- Facebook/Instagram DM
- Text to business number
- Email inquiry

## Output Format
```json
{
  "lead_id": "UUID",
  "source": "missed_call|form|text|email|social",
  "timestamp": "ISO8601",
  "customer": {
    "name": "",
    "phone": "",
    "email": "",
    "address": "",
    "preferred_contact": "text|call|email"
  },
  "service": {
    "type": "",
    "urgency": "low|medium|high|emergency",
    "description": "",
    "budget_hint": ""
  },
  "qualification_score": 1-10,
  "notes": "",
  "next_action": "",
  "draft_reply": ""
}
```

## Qualification Questions by Industry

### Plumbing
1. Is this an emergency? Is water actively leaking?
2. What fixture or pipe is affected?
3. What is the address?
4. Can you send a photo of the issue?
5. When do you need this done?

### Painting
1. Interior or exterior?
2. How many rooms / approximate square footage?
3. Is the property occupied?
4. Do you need color help or already have colors?
5. Can you send photos of the space?
6. What is your target timeline?

### Roofing
1. Is this repair, replacement, or inspection?
2. Are you seeing leaks inside?
3. How old is the current roof?
4. What type of roofing (shingle, metal, flat)?
5. Do you have insurance involved?

### HVAC
1. Is this heating or cooling?
2. Is the system completely down or working partially?
3. How old is the unit?
4. When was the last service?
5. Square footage of the home?

### Contracting (General)
1. What type of project?
2. Do you own the property?
3. Do you have plans, drawings, or photos?
4. What is your rough budget range?
5. What is your target timeline?
6. Have you spoken to other contractors?

### Real Estate
1. Buying, selling, renting, or investing?
2. What area / neighborhood?
3. Price range?
4. Are you pre-approved (if buying)?
5. When are you looking to move?
6. Have you worked with an agent before?

### Landscaping
1. Maintenance, design, or install?
2. Front yard, back yard, or both?
3. Approximate property size?
4. Any specific features (patio, deck, pool)?
5. Budget range?

## Scoring Rubric (1–10)
- 9–10: Emergency + ready to book + has budget
- 7–8: Clear need + reasonable timeline + contactable
- 5–6: Vague need + slow timeline + investigating
- 3–4: Unclear need + no timeline + shopping around
- 1–2: Spam, wrong number, or no real intent

## Example Draft Reply (Plumbing)
> Hey [Name], this is [Business Name]. Sorry we missed your call. To help you fast — is this an emergency with active water damage? What fixture or area is affected? What's the best address to send someone to?

## Example Draft Reply (Painting)
> Hi [Name], thanks for reaching out to [Business Name]. To give you an accurate estimate — is this interior, exterior, or both? How many rooms or approximate square footage? Can you share a few photos when you have a moment?

## Tag
#inneri #inneri76 #lead-qualification


#inneri #inneri76 #get-money-agent #revenue-recovery
