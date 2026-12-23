var val = { a: 5, b: 10 }

function test(obj, val, j, x, y, z) {
    obj.a = val.a; // PutById after GetById
    if (val.b)     // GetById to access val in a register again.
        val.b++;
}

noInline(test);

function runTest() {
    for (var j = 0; j < 50; j++) {
        var objs = [];

        let numberOfObjects = 200;
        for (var k = 0; k < numberOfObjects; k++) { 
            var obj = { };

            // Condition 3.
            // Fuzzing the amount of property storage used so that we can get the
            // repatch stub generator to resize the object out of line storage, and
            // create more register pressure to do that work. This in turn causes it to
            // need to preserve registers on the stack.
            var numInitialProps = j % 20;
            for (var i = 0; i < numInitialProps; i++)
                obj["i" + i] = i;

            objs[k] = obj;
        }

        // Condition 4.
        // Put all the objects in the GC's oldGen so that we can exercise the write
        // barrier when we exercise the PutById.
        gc();

        for (var k = 0; k < numberOfObjects; k++) {
            // Condition 2.
            // Eventually, the IC will converge on the slow path. Need to gc()
            // periodically to repatch anew.
            if (k % 97 == 1 && j % 5 == 1)
                gc();

            test(objs[k], val, j);
        }
    }
}

noDFG(runTest); // Condition 5.
runTest();
