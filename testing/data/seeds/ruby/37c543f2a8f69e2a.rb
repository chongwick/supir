  RESULT = []
  RESULT << defined?(yield)
  RESULT << block_given?

  1.times do
    RESULT << defined?(yield)
    RESULT << block_given?
  end

  module ModuleContext
    1.times do
      RESULT << defined?(yield)
      RESULT << block_given?
    end
  end

  class << self
    RESULT << defined?(yield)
    RESULT << block_given?
  end

  RESULT.any?
