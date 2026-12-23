      th = Thread.new { Thread.current[:cat] = 'meow' }
      th.join
      var = :not_updated
      th.fetch(:cat) { var = :updated }.should == 'meow'
      var.should == :not_updated
