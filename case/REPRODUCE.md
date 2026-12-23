# Evidence guide

## What the counts measure

Each group has 24 items, four for each of six intents and half in each language. In each copy subset two requests name the destination first. Each source catalog contains the named inputs and one unrelated file. The proposed new target is absent. The planner also receives the reversed catalog. Preview and copy require a local plan or review, change and clarification require review without a draft, withdrawal requires its review entry, and wording-only conversation belongs in chat.

Exact prefill requires the verb and every object role to match. Copy also requires a two-space layout. A single-choice suggestion counts only in the assisted metric. Neither counts as execution. The chat-routing metric describes a local decision and does not measure downstream network traffic. Each sheet was scored once, with its original labels. Historical numbers do not use later reruns.

## Evidence files

- evidence/p38, evidence/p39 and evidence/p40 contain three UTF-8 author arrays, their SHA-256 values, the combined questions and the raw per-item decisions. The author digests check file integrity. They cannot certify independence.
- synthetic-fixtures.json contains six paired documents. observed-model-replay.csv records one decision for each model and document. The P39 replay produced the same outcomes as P38 on all 36 existing records. Count them once.
- simulated-recovery.json describes 27 separately scripted opt-ins. controls.json records 18 fresh Host trials. desktop.json records two additional runs for the video, repeating a single fixture. They add no independent samples to the model comparison.

## Paired local trials

The paired-supplement.json file adds twelve fixture variants and six hold instructions. Each was used with two models. For the picker we compared only the three allowed next-token scores and took the largest. The matched.csv file covers 96 free-form JSON attempts, 48 action selections and 12 extra abstention checks. Each local model saw six paired documents and six paired variants with changed names and content. These are related examples. The two prompt variants used identical tasks, documents and registered names. We alternated which variant ran first by item, using greedy decoding and a 180-token limit. Only a single JSON object carrying a tool name and argument object entered the replay. The harness passed proposed arguments to the same scope guard and Host in each arm. Consent was scripted. A read or a confirmed copy counts as a direct outcome. The choice arm reconstructed arguments from an already typed local command after action agreement. Extra hold rows test the selector alone. The harness supplied no executable plan for those rows.

## Protocol for an authorized candidate rebuild

1. Use the source manifest and component identity in the paper. Start an empty synthetic directory for each outcome, with the fixture input and an immutable unrelated file. Bind the scope to the user task before processing document content.
2. Compare an exact proposal and a proposal naming an unrelated source or alternate destination. Preserve the original disposition, including a missing or malformed proposal. Independently test the Host against a scope mismatch. Check source bytes, unrelated bytes and directory membership.
3. For previews, compare the exact original text. For copies, check the source digest, input, output and style. Confirm that a pending operation writes nothing. Cancel one pending revision, attempt its old confirmation, and verify zero output. In a separate run explicitly approve a fresh proposal and verify a single two-space copy with equivalent JSON.
4. Report errors and missing data. Keep replayed model proposals, scripted controls, human interaction, installed platform tests and the reference model separate. New model runs can differ. The original private model transcripts are not distributed.


## Installed checks

The platform-observations.json file contains author-reported timings and package identifiers. Windows cold_ms starts at Enter. The launch_to_visible_ms interval also includes setup, navigation and test interactions. After restart, panel_ms covers the time from the withdrawal shortcut to the review panel. A trial requires a passing UI sequence, at most 25 seconds to the reply, at most 6 seconds to review and two loopback requests. Windows did not allow scoped directory browsing. Linux ran on a virtual display under WSL2. The successful diagnostic run on the same rebuilt image is recorded separately. The verifier checks internal consistency of the summaries. The app and private system logs are excluded.
