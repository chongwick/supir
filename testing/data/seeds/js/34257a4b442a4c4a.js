let parent = createExternalizableString("A".repeat(120));
externalizeString(parent);
let slice = parent.substring(100);
Sandbox.corruptObjectField(slice, 'offset', 0x80000000);
eval(slice);
