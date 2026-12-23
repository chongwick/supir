    bug8153 = "ruby-core:53650"
    r = [1]
    def r.respond_to?(*)
      super
    end
    assert_equal [[42, 1]], [42].zip(r), bug8153
