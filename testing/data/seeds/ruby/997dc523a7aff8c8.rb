    begin
      verbose_bak, $VERBOSE = $VERBOSE, false
      node = RubyVM::AbstractSyntaxTree.parse("1 + 2")
    ensure
      $VERBOSE = verbose_bak
    end
    locations = node.locations

    assert_equal(RubyVM::AbstractSyntaxTree::Location, locations[0].class)
