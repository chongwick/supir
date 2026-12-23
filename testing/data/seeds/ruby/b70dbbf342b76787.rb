      no_block = eval <<-EOF
        proc {|arg1, &nil| arg1}
      EOF

      no_block.call(:a).should == :a
      -> { no_block.call(:a) {} }.should.raise(ArgumentError, 'no block accepted')
