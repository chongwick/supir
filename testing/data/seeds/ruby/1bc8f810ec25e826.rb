    x = Object.new
    assert_match(/\A#<Object:0x\h+>\z/, x.inspect)

    x.instance_variable_set(:@ivar, :value)
    assert_match(/\A#<Object:0x\h+ @ivar=:value>\z/, x.inspect)

    x = Object.new
    x.instance_variable_set(:@recur, x)
    assert_match(/\A#<Object:0x\h+ @recur=#<Object:0x\h+ \.\.\.>>\z/, x.inspect)

    x = Object.new
    x.instance_variable_set(:@foo, "value")
    x.instance_variable_set(:@bar, 42)
    assert_match(/\A#<Object:0x\h+ (?:@foo="value", @bar=42|@bar=42, @foo="value")>\z/, x.inspect)

    # Bug: [ruby-core:19167]
    x = Object.new
    x.instance_variable_set(:@foo, NilClass)
    assert_match(/\A#<Object:0x\h+ @foo=NilClass>\z/, x.inspect)
    x.instance_variable_set(:@foo, TrueClass)
    assert_match(/\A#<Object:0x\h+ @foo=TrueClass>\z/, x.inspect)
    x.instance_variable_set(:@foo, FalseClass)
    assert_match(/\A#<Object:0x\h+ @foo=FalseClass>\z/, x.inspect)

    # #inspect does not call #to_s anymore
    feature6130 = '[ruby-core:43238]'
    x = Object.new
    def x.to_s
      "to_s"
    end
    assert_match(/\A#<Object:0x\h+>\z/, x.inspect, feature6130)

    x = eval(<<-EOS)
      class Inspect\u{3042}
        new.inspect
      end
    EOS
    assert_match(/\bInspect\u{3042}:/, x)

    x = eval(<<-EOS)
      class Inspect\u{3042}
        def initialize
          @\u{3044} = 42
        end
        new
      end
    EOS
    assert_match(/\bInspect\u{3042}:.* @\u{3044}=42\b/, x.inspect)
    x.instance_variable_set("@\u{3046}".encode(Encoding::EUC_JP), 6)
    assert_match(/@\u{3046}=6\b/, x.inspect)

    x = Object.new
    x.singleton_class.class_eval do
      private def instance_variables_to_inspect = [:@host, :@user]
    end

    x.instance_variable_set(:@host, "localhost")
    x.instance_variable_set(:@user, "root")
    x.instance_variable_set(:@password, "hunter2")
    s = x.inspect
    assert_include(s, "@host=\"localhost\"")
    assert_include(s, "@user=\"root\"")
    assert_not_include(s, "@password=")
