<?php

namespace {
    interface Iface {}
    trait Tr {}
    class ParentC implements Iface {}
    class ChildC extends ParentC {
        use Tr;
    }
}

namespace MyNS {
    interface NSIface {}
    trait NSTr {}
    class NSParentC implements NSIface {}
    class NSChildC extends NSParentC {
        use NSTr;
    }
}

namespace {

// The no-autoload path missed the leading-backslash strip before the fix.
var_dump(class_parents('\ChildC', false));
var_dump(class_parents('\ChildC'));
var_dump(class_implements('\ParentC', false));
var_dump(class_uses('\ChildC', false));

// Same for namespaced classes.
var_dump(class_parents('\MyNS\NSChildC', false));
var_dump(class_parents('\MyNS\NSChildC'));
var_dump(class_implements('\MyNS\NSParentC', false));
var_dump(class_uses('\MyNS\NSChildC', false));

}
?>
