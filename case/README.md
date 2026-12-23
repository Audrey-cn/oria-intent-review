# Oria × RPE Harness | Evaluator guide

Open index.html locally. Watch Walkthrough.mp4 or read the paper first. The video shows a Mac Electron test window connected to the real candidate planner and Host. The operator decisions are scripted. The window is a dedicated test interface.

Use Python 3.9 or newer from the extracted folder. No dependencies, credentials or network access are required. Keep the file inventory unchanged.

    python3 -IB demo.py
    python3 -IB verify.py

The first command demonstrates a read, a mismatched proposal, cancellation, a stale approval, a separately approved copy and duplicate prevention using in-memory dictionaries. This reference model illustrates a policy. Its Python object ticket has no production authentication or persistence.

The second command checks the inventory, independently counts the three rounds of blind sheets, checks object bindings, and audits the supplied model replay and Host control records. Both commands should print PASS and exit with status zero. Integrity is relative to the supplied manifest. Use a separately obtained archive digest for provenance.

The package contains no candidate executable, model transcripts or private source code. It can reproduce the reference behavior and verify the published observations. Re-executing the original desktop implementation requires access to that exact candidate. See REPRODUCE.md for the protocol.
