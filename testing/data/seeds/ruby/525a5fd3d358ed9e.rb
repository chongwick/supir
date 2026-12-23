      th = Thread.new { Thread.current[:cat] = 'meow' }
      th.join
      th.fetch(:cat) { true }.should == 'meow'
