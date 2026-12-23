      parent = Class.new do
        def m(*args, **kwargs)
          [args, kwargs]
        end
      end

      child = Class.new(parent) do
        ruby2_keywords def m(*args)
          super(*args)
        end
      end

      obj = child.new

      empty = {}
      obj.m(**empty).should == [[], {}]
      Hash.ruby2_keywords_hash?(empty).should == false
      obj.m(empty).should == [[{}], {}]
      Hash.ruby2_keywords_hash?(empty).should == false

      obj.m(a: 1).should == [[], {a: 1}]
      obj.m({a: 1}).should == [[{a: 1}], {}]

      kw = {a: 1}

      obj.m(**kw).should == [[], {a: 1}]
      obj.m(**kw)[1].should == kw
      obj.m(**kw)[1].should_not.equal?(kw)
      Hash.ruby2_keywords_hash?(kw).should == false
      Hash.ruby2_keywords_hash?(obj.m(**kw)[1]).should == false

      obj.m(kw).should == [[{a: 1}], {}]
      obj.m(kw)[0][0].should.equal?(kw)
      Hash.ruby2_keywords_hash?(kw).should == false
