function fun() {
            test262unresolvable = null;
            "use strict";
            assert.sameValue(test262unresolvable, null);
        }
        fun();
