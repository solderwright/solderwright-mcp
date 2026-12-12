---
name: design-a-circuit
description: Turn a plain-language circuit request into a composed CircuitRecall project. Use when the user says what they want to build, such as a 3.3 V supply from USB-C, a sensor input, a motor driver or an audio stage, and you need to pick blocks and join them.
---

# Design a circuit from a request

## 1. Pin down the request

Ask only for what you cannot assume: input source and voltage, output voltage and current, any logic level or bus the sections must talk over. Write the numbers down before you search.

## 2. Pick blocks

- `search_blocks` with a short query describing the real need and, when you know them, `filters` to remove near misses. Search returns a few short summaries. Look at two or three of them, not one.
- `get_block` on the candidates you are seriously considering, not on every hit. Read the ports (voltage, current, logic level, analog range, bus), the warnings, the badge, and the bench limits.
- Prefer the block whose ports match the request. A value variant is an option on a block, not a new block.
- Blocks are building blocks, not whole boards. Expect to join several.

## 3. Compose

```json
{
  "blocks": [{ "id": "<block id from search>", "prefix": "IN" }, { "id": "<block id from search>", "prefix": "REG" }],
  "connections": [{ "name": "V5", "members": ["IN.<PORT>", "REG.<PORT>"] }],
  "common_gnd": true
}
```

- `prefix` gives each block its own reference namespace. Members are `PREFIX.PORT`.
- Typed ports on a joined net are checked: rail voltage and current, logic level, analog range, bus type. Mismatches come back as findings with a code such as `COMPAT.rail_voltage`.
- Copper between blocks is not routed. Say so when you show the result.
- The result carries a `project_id`. Keep it. Use `edit_design` (`add_block`, `remove_block`, `connect`, `disconnect`, `ack`) to edit it, `get_project` and `get_project view=diff` to look, `manage_project action=branch` and `manage_project action=revert` to try alternatives.

## 4. Read the findings

- Report every finding to the user. Do not hide a warning to make the answer tidy.
- A mismatch is a question, not always an error. Read the block with `get_block` before you decide a connection is wrong, and tell the user what you found.
- Fix the design with `edit_design`, then compose or check again. Do not argue with a finding.

## 5. Hand over

Summarize: the blocks, the nets, the findings, what was not checked. Then remind the user to review the sheet before building anything. Do not say the design works or is ready.
