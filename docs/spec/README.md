# d7code spec

What d7code is and how it behaves, by subject. Written so that someone who never saw the planning can build from it.

**Status: v0.1.0, documentation only.** Stages describe build order, not versions. Only the owner can declare the complete product ready and authorize a version change. See [Q1524](12-website-and-launch.md#release-authority).

## Pages

- [What d7code is](01-product.md)
- [Agents](02-agents.md)
- [Sessions](03-sessions.md)
- [Approvals, security and privacy](04-approvals-and-security.md)
- [Projects and git](05-projects-and-git.md)
- [The interface](06-interface.md)
- [Skills, MCP servers and scripts](07-skills-and-tools.md)
- [Architecture](08-architecture.md)
- [Linux](09-linux.md)
- [Speed, testing and tools](10-quality.md)
- [Building and releasing](11-building.md)
- [Website, docs and launch](12-website-and-launch.md)

Also part of the spec: the [glossary](../../GLOSSARY.md), the [theme](../design/theme.md) and the [decision records](../adr).

## How to read it

- Every rule keeps the number it got during planning, such as Q1281. Use it when you refer to a rule.
- "You" is the person using d7code. "The owner" is the person who builds it.
- The [full list of answers](../plan.md) is in the order they were given, and also holds the facts behind them, with sources. Where the two differ, this spec wins.
- [Research](../research) holds what was measured or tried with the real agents, git and Electron.

## What still needs evidence

All [eight stage 0 gates](stage-zero.md) are pending, including agent permissions, isolation, recovery, headless operation, package protection, storage, speed and accessibility. Real-account trials and vendor confirmations are separate production requirements. Read the [release checklist](12-website-and-launch.md#release-checklist) before making any readiness claim.

The [review resolutions](../review/resolutions.md) map the original 74 findings to the revised rules. The [asset guide](../review/assets.md) distinguishes source artwork, imported resources and generated outputs.

## Proposed, not yet a production requirement

[Project memory](13-project-memory.md) describes a local, optional feedback loop. The owner must accept it before implementation. References in other pages specify safety constraints if adopted.

## Replaced answers

These were given during planning and later replaced or merged.

| Answers | Now in |
|---|---|
| Q13 | Q56 |
| Q16, Q62 | Q936 to Q938 |
| Q58, Q86 to Q87 | the theme and Q1486 |
| Q66 | Q584 to Q592 |
| Q74, Q1508 to Q1509 | process only, not part of the product |
| Q85 | Q966 |
| Q90 | Q848 |
| Q97, Q804 | Q845 |
| Q107 | Q1256 |
| Q108, Q231, Q643 | Q1496 |
| Q111 | Q1038 |
| Q124 | Q428 |
| Q135 | Q606 |
| Q140 | Q442 |
| Q144, Q1066, Q1309 | Q1483 |
| Q153 | Q392 to Q396 |
| Q156, Q452, Q992, Q995 | Q1488 |
| Q173 | Q1420 |
| Q227 | Q1042 |
| Q230 | Q723 and Q724 |
| Q234 | the shortcut list |
| Q254 | Q592 |
| Q260 | Q1522 |
| Q287 | Q1240 |
| Q288 | Q1241 |
| Q292 | Q1458 |
| Q330 | Q1218 |
| Q364 | Q1106 |
| Q367 | Q1111 |
| Q398, Q1007 to Q1009 | Q1499 and Q1500 |
| Q401 | Q668 |
| Q402, Q1001 to Q1002 | Q1497 |
| Q407 to Q408 | Q1492 |
| Q415, Q1026 | Q1501 |
| Q422, Q1030 | Q1493 |
| Q434 | Q648 |
| Q450 | Q655 |
| Q453 | Q1489 |
| Q455 | Q1082 |
| Q456 | Q1083 |
| Q509 to Q510, Q577, Q620 | dropped by the owner |
| Q511 | Q1568 |
| Q512 | Q1526 |
| Q513 | Q1543 |
| Q538 | Q1219 |
| Q539 | Q1231 |
| Q555 | Q1289 |
| Q572 | Q1562 |
| Q573 | Q588 |
| Q593 | Q571 |
| Q603 | Q1248 |
| Q621, Q1168 to Q1169, Q1171, Q1173 | this spec |
| Q726 to Q727, Q729, Q1183 to Q1198 | the theme |
| Q731 | Q1212 |
| Q737 | Q1243 |
| Q739 | Q200, Q1364, Q1365 and Q1291 |
| Q759, Q1010 | Q1505 |
| Q777 | Q1331 |
| Q787 | Q1286 |
| Q793 | Q1319 |
| Q874 | Q1484 |
| Q886, Q1504 | left out until after production, like Q757 |
| Q900 | Q1199 and Q1200 |
| Q971 | Q681 |
| Q972 | Q680 |
| Q976 | Q245 |
| Q977 | Q170 |
| Q978 | Q362 |
| Q979 | Q923 |
| Q980 | Q34 |
| Q982 | Q753 |
| Q993 | Q1490 |
| Q996 | Q1491 |
| Q999 | Q1495 and Q1496 |
| Q1031 | Q1494 |
| Q1095 to Q1096 | Q275 |
| Q1097 | Q877 |
| Q1098 | Q274 |
| Q1099 | Q69 |
| Q1101 | Q178 |
| Q1102 | Q634 |
| Q1103 | Q194 |
| Q1170 | Q83 |
| Q1174 to Q1181 | the list of features after production |
| Q1215 | Q733 |
| Q1242 | Q1513 |
| Q1265 to Q1266 | Q862 |
| Q1267 | the glossary |
| Q1352 | Q94 |
| Q1506 | Q677 |
| Q1507 | Q1400 |
| Q1515 | Q862 and Q1087 |
| Q1516 | Q296 and Q1399 |
| Q1517 | Q158 and Q1498 |
| Q1518 | Q187 |

## Shared answers

These historical IDs shared the same original answer. Read the current rule on the right.

| Historical | Current |
|---|---|
| Q5 | Q4 |
| Q7 | Q6 |
| Q8 | Q3 |
| Q9 | Q3 |
| Q19 | Q11 |
| Q33 | Q18 |
| Q42 | Q14 |
| Q52 | Q15 |
| Q65 | Q64 |
| Q68 | Q67 |
| Q163 | Q162 |
| Q180 | Q179 |
| Q183 | Q182 |
| Q188 | Q186 |
| Q193 | Q192 |
| Q195 | Q194 |
| Q197 | Q18 |
| Q207 | Q206 |
| Q224 | Q223 |
| Q237 | Q236 |
| Q248 | Q247 |
| Q259 | Q258 |
| Q263 | Q84 |
| Q580 | Q579 |
| Q619 | Q20 |
