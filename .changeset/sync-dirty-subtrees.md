---
'@antv/g-lite': patch
---

perf: syncHierarchy and notifyMutationObservers walk only the subtrees with changed transforms or pending bounds changes, instead of every node in the scene on every frame
