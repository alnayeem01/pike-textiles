# AI Disclosure & Prompt Log
 Hi Prof, I have used Grok build (foremerly known as Cursur an Ai intigrated IDE) to design and develop this project. 

This document records all user prompts given to the AI coding assistant throughout the `pike-textiles` project, numbered incrementally in chronological order.

---

## Prompt 1

- **Date:** 2026-12-12
- **Prompt:**
  > /Users/alnayeem01/Desktop/projects/pike-textiles -- hey we will be co-workign on this folder for a project -- for as a requiremetn of this proejct i need to documetn all promt i give as we go -- so first intructions before we deep dive as we go i wan you to ncely with incrementall numbering docuemtn my prometn directly there /Users/alnayeem01/Desktop/projects/pike-textiles/docs/ai-disclosure.md --wait for more context

---

## Prompt 2

- **Date:** 2026-12-12
- **Prompt:**
  > here are the context of the proejct - read only for now than we will follow SDLC and icrementilly toghere will move forward - **From:** Nicholas Caldwell (`N.Caldwell@uos.ac.uk`)
  > **CC:** Jenni Carberry (`J.Carberry@uos.ac.uk`)
  > **Date:** Friday 11 Dec 2026, 11:51 AM GMT
  > **Subject:** KTP University of Suffolk and Pike Textiles Technical Interview
  >
  > ---
  >
  > Dear Al Shahriar
  >
  > Congratulations. You have progressed to the next stage of the application process for the University of Suffolk and Pike Textiles KTP.
  >
  > We are very pleased to send you the task ahead of the online interview stage.
  >
  > This scenario is a simplified version of the Configure-Price-Quote elements of the intended Digital Decision Support system for Pike Textiles.
  >
  > A customer has asked Pike Textiles to quote for a set of swatches to form a sample book for the upholstery of a three-piece suite of furniture. Using a web-based application, the Pike designer should be able to specify the materials, the number and variety of colours for the set of swatches, the number of sample books, date required, and any other requirements. The system should then calculate a cost for the order based on materials, volume and complexity of the job, including worker and machine time. The system should then issue a proposed quote adding a suitable margin to the base price and shipping cost.
  >
  > Please can you:
  >
  > 1. Produce a list of potential requirements for this app
  >
  > 2. Produce an architectural diagram
  >
  > 3. Sketch a user interface design for the app
  >
  > 4. Code and test at least one user interface screen of this prototype app (you may use any programming language of your choice, and can estimate values for materials, machine and people time, job complexity, etc).
  >
  > 5. Ensure your design is able to sensibly separate configuration and costing logic rules (e.g. there may be a constraint on how many distinct swatches can be contained in a single sample book) and costing data (e.g. specific costs of materials) from the interface, and describe how this might be achieved at scale.
  >
  > If you use AI to assist, please disclose this, and provide us with the name of the AI tool(s) used and all prompts used.
  >
  > Please send us your documents, code and a working executable as a Zip file by email to me at n.caldwell@uos.ac.uk before midnight on 15 December 2026 for discussion at an online interview on either 17 or 18 December 2026. In the email please also send a link to a GitHub repository for your code and a live link to your (deployed) code.
  >
  > Please confirm your willingness to proceed by replying to this email. Arrangements for the interview will follow.
  >
  > Best wishes,
  >
  > Nicholas
  >
  > Professor Nicholas HM Caldwell, BA PhD CEng CITP FBCS FRMS SFHEA
  > Professor of Information Systems Engineering
  > Director of Digital Futures Institute and BT Professor
  > Research and Knowledge Exchange Directorate
  > University of Suffolk
  > Postal: Neptune Quay, Ipswich, IP4 1QJ; Tel: +44 (0)1473 338609

---

## Prompt 3

- **Date:** 2026-12-12
- **Prompt:**
  > we will go for discovery adn requiremtns -- based on the context prof has shared we will gather the ft and nft first analise them as well -- you can seee i have created a product and a engineering folder wehre shoudlwe better keep these requiremnts

---

## Prompt 4

- **Date:** 2026-12-12
- **Prompt:**
  > lets document them in product folder in two separe md file on for ft and one for nft

---

## Prompt 5

- **Date:** 2026-12-12
- **Prompt:**
  > hi --- we need do reivison here lets try to keep focus to stay withgin the requiremtns sent by prof and stay wihtign it -- form nft tell me whcih ones we should keep, shorten or remove

---

## Prompt 6

- **Date:** 2026-12-12
- **Prompt:**
  > yes update it

---

## Prompt 7

- **Date:** 2026-12-12
- **Prompt:**
  > now the functionalr requirments lets revise them based on the requiremtns shared by prof

---

## Prompt 8

- **Date:** 2026-12-12
- **Prompt:**
  > yes u[date it

---

## Prompt 9

- **Date:** 2026-12-12
- **Prompt:**
  > yes i woudl like to move on to desginign architecture -- but let me discuss a little about proejct more so i and you have a clearer picture of what to desing as this for a interview proejct what will be not develop -- for a system like this we need auth/database adn other intigration as well to maek prod ready based on what prof asked -- where will we keep the line and stop implimenting -- keep discussion short and ask question dont make descison based on assumptinos

---

## Prompt 10

- **Date:** 2026-12-12
- **Prompt (Structured Scope & Architecture Decisions):**
  > - **Prototype Runtime Architecture:** Frontend-only web app with cleanly decoupled rules/costing engine + JSON data files
  > - **Production Features Boundary:** Document Auth, DB, Admin UI & ERP integrations in At-Scale Architecture only — do NOT build them
  > - **Tech Stack:** "as decided that we would only develop the bit prof asked we woudl stay with next.js frontend only other wise we woodl go for express + postgress or mongodb based on data type + next.js and yes i would like to keep all code in typescript and for modenr web deisng lets stay with tailwindCss"
  > - **Deployment & Packaging:** "the website i will host in my personal firebase thats fine easy to present and as deliverabel like prof asked at the end i will send him a zip of everything"

---

## Prompt 11

- **Date:** 2026-12-12
- **Prompt:**
  > I need you do the following changed in architecture.md ( frist keep as short as possibel --- keep one bit for the ui protype we will build as prof asked. seodn keep that short as well of an actual architecture.md we will use a  excalidraw go very slow and let us dicsuss as we move rather than you writign thousan of doc  -- here is your taks 1. simplify that @pike-textiles/docs/engineering/architecture.md  file as discuss 2. let us discuss on how you will help me build that excalidraw disgram 3. to clearity remove mongoDB dont metin anywhere let us stick to pgadmin only for now 4. in protype of UI we will from a static data folder as we are not going to develop the backend yet .

---

## Prompt 12

- **Date:** 2026-12-12
- **Prompt:**
  > 1. first create a tools foolder and weirte code in .ts so later on we can create any excalidraw disgram easily in this codebase 2. than we will disciso nadn create .excalidraw for the architecture design

---

## Prompt 13

- **Date:** 2026-12-14
- **Prompt:**
  > lets do them as separate first let us focus on the original architecture --- lets do the propose architure design with AWS ( here are few tools i sugggest 
  > 1. Cognito for Auth 
  > 2. ec2 or serverless containers 
  > 3. managed sql on ec2 or manged sql service like aurora based on requiremtns 
  > 4. Website hosting we cna keep on amplify + cloudfront  ) now you porosra a design we will capr on it and thatn we will draw

---

## Prompt 14

- **Date:** 2026-12-14
- **Prompt:**
  > one small recap on the requiremtns shared does they clearify or requires those roles we are considering

---

## Prompt 15

- **Date:** 2026-12-14
- **Prompt:**
  > thats fine as we have classified as a shudl have -- ok now lets finalise the design and we cna move forward - 1. rds, ALB would give us proper prod support than again depends on how busy trafffic we woudl expect yes on s3 must have

---

## Prompt 16

- **Date:** 2026-12-14
- **Prompt:**
  > her i need your refactos - i asked for one helper file for us to draw any .excaldraws is that possibel or we need to write file eay time ?

---

## Prompt 17

- **Date:** 2026-12-14
- **Prompt:**
  > /Users/alnayeem01/Desktop/projects/pike-textiles/docs/engineering/production-architecture.excalidraw-- i have excalidraw extension but i am not beign able to see the excalidraw

---

## Prompt 18

- **Date:** 2026-12-14
- **Prompt:**
  > [TypeScript diagnostics on tools/excalidraw.ts: Cannot find name 'node:fs', 'node:path', 'node:url', 'process'] fix those iseeu i thnk we need to isnatll those dependencies

---

## Prompt 19

- **Date:** 2026-12-14
- **Prompt:**
  > i cant see that file still

---

## Prompt 20

- **Date:** 2026-12-14
- **Prompt:**
  > also the svg not visible

---

## Prompt 21

- **Date:** 2026-12-14
- **Prompt:**
  > undo the pages you jhave and new code -- clear it up -- find the root cause why our .excalidraw no trunnign is it beacue of enironemtn seutp maybe -- noramlly i have it inside my express or djanogo codebase

---

## Prompt 22

- **Date:** 2026-12-14
- **Prompt:**
  > found the isseu this is just the curosr app not runnign it i have tested all oher porject as well none was abel to open it see online for any solution for this .excalidraw issue

---

## Prompt 23

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code (session moved from Grok Build)
- **Prompt:**
  > /Users/alnayeem01/Desktop/projects/pike-textiles -- we are workign on this folder - let me get the context form grok build - we have moved to grok cli + vs code as .excalidraw was not workin on grok build. [prior session pasted for context — Prompts 1–22] read these prevido chat so yo hav contxt and i will quickly review the design

---

## Prompt 24

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > did read the context about htat you have to log all promt ehre /Users/alnayeem01/Desktop/projects/pike-textiles/docs/ai-disclosure.md  continue to do so form now on adn on emore josn -- help me simply htis design - /Users/alnayeem01/Desktop/projects/pike-textiles/docs/engineering/production-architecture.excalidraw  go thorhg and identify what are the thign we neeed to change alos hwo we cna turn this into a higher level system architecture

---

## Prompt 25

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > yup lets do that

---

## Prompt 26

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > it still loksk same did you really update the file

---

## Prompt 27

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > as we moved form a older caht do you have the context of the origianl email i got from prof ? yes or no

---

## Prompt 28

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > ok now we have completed the requirenmetn analysis and system architecture what is next - also confirm me the plan i had for the prof asked UI part

---

## Prompt 29

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > ok first lets do hte baseline owrk setp hte next.js fodler lcoall use the root fodler dont nest it

---

## Prompt 30

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > its running locally - fodler stucture is good - now lets see - prof asked for a UI sketcha adn for devlopmetn we will only do one screen - how do you suggest we go for it - also we need to finalise a theem for the web. if we ere doing all out development - i normally use tanstack query adn createa reauslt api client mainaa service and hookes fodler adn reuasable componete and serve the data. as we are doign only one page how shdul we go on abou tit

---

## Prompt 31

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > give me our suggestip for the UI sketch what tools do you suggest we sue and where you cna direclty help me .excalidraw or figma ( note: we cna connext via mcp ) or on the broser i can log you in on my figma ) suggest few approach for theme as this is for an interview and we ahve the requremnts shread by prof based onthe type of website suggest the theme and we would finalise

---

## Prompt 32

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > for clarificatoin he asked 1. i ui do develop and 2. skectch full or also one screen ?

---

## Prompt 33

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > go for it

---

## Prompt 34

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > ok lets go for the acutal one UI he asked to develop and test ( i will do functinonal test dont write jest test cases for htis normal U`I ) instead setup the baseline and wheer applcianleb if on that UI bit we need data validation we will add them there  ). Give me your three propose on whihc UI interface we should develop

---

## Prompt 35

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > go for 1

---

## Prompt 36

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > /Users/alnayeem01/Desktop/projects/pike-textiles/src/data  can we organise them to look liek they are coming form api calls- for better presenation to prof

---

## Prompt 37

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > /Users/alnayeem01/Desktop/projects/pike-textiles/src/components/quote-desk.tsx  use more reusable componesnt for later mantensy and matanabiility

---

## Prompt 38

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > one last fix is - fix the resonisve ness to enure it is resposnive onall kidn of screen - mobile responsive enss is also a priority

---

## Prompt 39

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > on the compoent level use arrow fucniotn only and FC componentes

---

## Prompt 40

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > ok one UI is done i have done a functional test as well. what other deliveranlt left to work on

---

## Prompt 41

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > the left picekr make it scrollabel will give better UX

---

## Prompt 42

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > in short is there any other deliverable left to work on other than sending this as a zip to prof

---

## Prompt 43

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > yes lets just setup with my firebase i will host on app hosting

---

## Prompt 44

- **Date:** 2026-12-14
- **Tool:** Grok CLI + VS Code
- **Prompt:**
  > i have setup the porject and connected teh repo form fireabse UI - i have setupt eh staign brnach as for cd --- we will do pr to staging
