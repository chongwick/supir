  class Foo
    def initialize
      @ivar = Hash.new { |h, k| h[k] = [] }
    end
  end
  Bar = Data.define(:foo)

  chain_ok = begin
    Ractor.make_shareable(Bar.new(Foo.new))
    false
  rescue Ractor::Error => e
    !e.message.include?("\n  from ") &&
      e.detailed_message.lines[1..].map(&:chomp) == [
        "  from Hash default proc",
        "  from @ivar on an instance of Foo",
        "  from member :foo on an instance of Bar",
      ]
  end

  class NoFreeze
    undef_method :freeze
  end

  freeze_ok = begin
    Ractor.make_shareable([NoFreeze.new])
    false
  rescue Ractor::Error => e
    e.cause.class == NoMethodError &&
      e.cause.name == :freeze &&
      e.detailed_message.include?("  from Array element at index 0")
  end

  chain_ok && freeze_ok
