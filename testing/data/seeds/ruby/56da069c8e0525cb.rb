    states = []
    outer = inner = nil

    outer = Fiber.new do
      inner = Fiber.new do
        outer.raise RuntimeError, "raised"
        states << :inner_continued
      end

      begin
        inner.resume
        states << :resume_returned
      rescue RuntimeError
        states << :outer_rescued
      end

      states << :outer_done
    end

    outer.transfer
    states.should == [:outer_rescued, :outer_done]
