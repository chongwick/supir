    th = Thread.new do
      Thread.current["cat"] = 'woof'
      Thread.current[:cat] = 'meow'
      Thread.current[:dog] = 'woof'
    end
    th.join
    th.keys.sort_by {|x| x.to_s}.should == [:cat,:dog]
