        eval(<<~RUBY).should == true
          s = "foo"
          s.equal?(+s)
        RUBY
