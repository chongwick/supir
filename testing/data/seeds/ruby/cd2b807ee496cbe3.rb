    assert_valid_syntax(<<~RUBY, parser: :*)
      # shareable_constant_value: experimental_copy
      while pending?
        OPTIONS = [:default, labels: []]
      end
    RUBY
