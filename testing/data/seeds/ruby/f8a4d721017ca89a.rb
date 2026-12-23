  FROZEN = Class.new.freeze

  Ractor.new do
    own = Class.new
    own.freeze
    "#{own.frozen?} #{FROZEN.freeze.frozen?}"
  end.value
