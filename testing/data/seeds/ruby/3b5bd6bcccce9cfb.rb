      h = Hash.ruby2_keywords_hash(a:1)

      def bar(a)
        a
      end

      h2 = bar(h)
      h2.should.equal?(h)
      Hash.ruby2_keywords_hash?(h).should == true
