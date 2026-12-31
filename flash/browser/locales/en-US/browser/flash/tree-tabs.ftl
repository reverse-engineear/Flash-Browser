# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

## Tree Vertical Tabs

sidebar-tree-vertical-tabs =
    .label = Tree vertical tabs

# $tabTitle (String) - The title of the tab that owns this tree.
flash-tree-disclosure-collapse = Collapse tree for { $tabTitle }

# $tabTitle (String) - The title of the tab that owns this tree.
flash-tree-disclosure-expand = Expand tree for { $tabTitle }

## Tab context menu commands for tree vertical tabs

flash-tab-context-reload-tree =
    .label = Reload Tree

flash-tab-context-mute-tree =
    .label = Mute Tree

flash-tab-context-unmute-tree =
    .label = Unmute Tree

flash-tab-context-unload-tree =
    .label = Unload Tree

flash-tab-context-collapse-tree =
    .label = Collapse Tree

flash-tab-context-collapse-tree-recursively =
    .label = Collapse Tree Recursively

flash-tab-context-expand-tree-recursively =
    .label = Expand Tree Recursively

flash-tab-context-expand-tree =
    .label = Expand Tree

flash-tab-context-close-tree =
    .label = Close Tree

flash-tab-context-close-descendants =
    .label = Close Children

flash-tab-context-bookmark-tree =
    .label = Bookmark This Tree…

flash-tab-context-copy-tree-links =
    .label = Copy Tree as Links

flash-tab-context-copy-descendants-links =
    .label = Copy Descendants as Links

flash-tab-context-collapse-all-trees =
    .label = Collapse All Trees

flash-tab-context-expand-all-trees =
    .label = Expand All Trees

## Tree tabs settings

flash-tabs-tree-heading =
    .label = Tree tabs

flash-tabs-tree-enable-toggle =
    .label = Show tabs as a tree
    .description = Tabs you open from another tab tuck in underneath it, so you can fold and move whole groups at once. This also turns on vertical tabs.

flash-tabs-tree-auto-attach-select =
    .label = Open new tabs

flash-tabs-tree-auto-attach-option-root =
    .label = On their own

flash-tabs-tree-auto-attach-option-child =
    .label = Tucked under the tab that opened them

flash-tabs-tree-auto-attach-option-sibling =
    .label = Next to the tab that opened them

flash-tabs-tree-auto-collapse-on-select-toggle =
    .label = When selecting a tab, automatically expand its branch and collapse the others

flash-tabs-tree-auto-collapse-on-attach-toggle =
    .label = Open a branch when a new tab joins it

flash-tabs-tree-expand-native-group-toggle =
    .label = Expanding a branch also expands its tab group

flash-tabs-tree-close-parent-select =
    .label = When you close a parent tab

flash-tabs-tree-close-parent-option-promote-first =
    .label = Put its first child in its place

flash-tabs-tree-close-parent-option-promote-all =
    .label = Lift its children up a level

flash-tabs-tree-close-parent-option-close-all =
    .label = Close the whole branch

flash-tabs-tree-close-parent-option-detach =
    .label = Move its children to the top level

flash-tabs-tree-close-parent-option-group =
    .label = Replace it with a group tab

flash-tabs-tree-successor-toggle =
    .label = Use tree relationships to choose the next active tab when closing a tab

flash-tabs-tree-drop-links-select =
    .label = When dropping links onto a tab

flash-tabs-tree-drop-links-option-load =
    .label = Open in that tab

flash-tabs-tree-drop-links-option-ask =
    .label = Ask each time

flash-tabs-tree-drop-links-option-child =
    .label = Open as child tabs

flash-tabs-tree-double-click-select =
    .label = Double clicking a tab

flash-tabs-tree-double-click-option-toggle =
    .label = Folds or opens its branch

flash-tabs-tree-double-click-option-close =
    .label = Closes its branch

flash-tabs-tree-double-click-option-none =
    .label = Does nothing

flash-tabs-tree-auto-group-pinned-toggle =
    .label = Group tabs opened from the same pinned tab

flash-tabs-tree-bookmark-restore-toggle =
    .label = Restore tree structure when opening bookmark folders

flash-tabs-tree-bookmark-group-toggle =
    .label = Group multiple trees opened from a bookmark folder

flash-tabs-tree-sticky-active-toggle =
    .label = Keep the current tab in view when its branch is folded away

flash-tabs-tree-propagate-muted-toggle =
    .label = Mute a tab’s children along with it

flash-tabs-tree-indent-input =
    .label = Indentation per level (pixels)
    .description = Space added for each nesting level, at least 1 pixel.

flash-tabs-tree-limit-depth-toggle =
    .label = Limit how deeply tabs can nest
    .description = Turn off for unlimited nesting.

flash-tabs-tree-max-depth-input =
    .label = Maximum nesting level
    .description = Top-level tabs are level 0. Existing branches are not rearranged.

## Dialog shown when a link is dropped onto a tab

flash-tree-drop-link-title = Open Dropped Link
flash-tree-drop-link-message = Where should the dropped link open?
flash-tree-drop-link-load = Load in This Tab
flash-tree-drop-link-child = Open as Child Tab
flash-tree-drop-link-remember = Remember this choice

## New tab tree relationship chooser

flash-tree-new-tab-action-button =
    .label = Choose new tab position
    .tooltiptext = Open a new tab at a chosen tree position

flash-tree-new-tab-independent =
    .label = Independent tab

flash-tree-new-tab-child =
    .label = Child of the current tab

flash-tree-new-tab-sibling =
    .label = Last sibling of the current tab

flash-tree-new-tab-next-sibling =
    .label = Next sibling of the current tab

## Group tabs

flash-tree-group-default-title = Group
# Variables:
#   $title (String) - The title of the first tab in the group.
flash-tree-group-title-and-more = { $title } and more
# Variables:
#   $title (String) - The title of the opener tab associated with the group.
flash-tree-group-tabs-from = Tabs from { $title }
flash-tree-group-temporary-label = Close this group when it has no tabs
flash-tree-group-temporary-aggressive-label = Close this group when one tab remains
