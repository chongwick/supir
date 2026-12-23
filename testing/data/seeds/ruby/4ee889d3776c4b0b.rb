        eval(<<~RUBY).should == false
          s = "foo"
          s.equal?(+s)
        RUBY
