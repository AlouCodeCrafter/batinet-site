# Configuration EmailJS pour BATINET

## Étapes (10 minutes)

### 1. Créer un compte EmailJS
→ Allez sur https://www.emailjs.com et créez un compte gratuit

### 2. Connecter votre Gmail
- Dashboard → "Email Services" → "Add New Service"
- Choisissez **Gmail**
- Connectez le compte **batinet.sn@gmail.com**
- Notez le **Service ID** (ex: `service_abc123`)

### 3. Créer un Template d'email
- Dashboard → "Email Templates" → "Create New Template"
- Configurez ainsi :

**Subject (objet) :**
```
Nouvelle demande de devis — {{service}}
```

**Body (corps du mail) :**
```
Bonjour BATINET,

Vous avez reçu une nouvelle demande de devis via votre site web.

━━━━━━━━━━━━━━━━━━━━
NOM      : {{nom}}
TÉLÉPHONE: {{tel}}
EMAIL    : {{email}}
SERVICE  : {{service}}
━━━━━━━━━━━━━━━━━━━━

MESSAGE :
{{message}}

━━━━━━━━━━━━━━━━━━━━
Ce message a été envoyé depuis le formulaire de contact de batinet.sn
```

- Notez le **Template ID** (ex: `template_xyz789`)

### 4. Récupérer votre Public Key
- Dashboard → "Account" → onglet **"General"**
- Copiez votre **Public Key** (ex: `aBcDeFgHiJkLmNoP`)

### 5. Renseigner les clés dans le code
Ouvrez `src/components/Contact.jsx` et remplacez :

```js
const EMAILJS_SERVICE_ID  = 'VOTRE_SERVICE_ID'   // ← votre Service ID
const EMAILJS_TEMPLATE_ID = 'VOTRE_TEMPLATE_ID'  // ← votre Template ID
const EMAILJS_PUBLIC_KEY  = 'VOTRE_PUBLIC_KEY'   // ← votre Public Key
```

### 6. Tester
Remplissez le formulaire → BATINET reçoit l'email dans sa boîte Gmail !

## Limites du plan gratuit EmailJS
- 200 emails / mois
- Pour plus : plan payant à partir de $15/mois
