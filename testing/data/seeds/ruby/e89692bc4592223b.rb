          hash = {foo: 1, bar: 2}
          proc = hash.to_proc

          hash.instance_exec(:foo, &proc).should == 1

          hash2 = {quux: 1}
          hash2.instance_exec(:foo, &proc).should == 1
