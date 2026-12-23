SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
SEQ_EVALUATORS = %w[class_eval class_exec eval instance_eval instance_exec module_eval module_exec].freeze
SEQ_PUBLIC = %w[
    class dup equal? freeze frozen? inspect instance_variable_defined? instance_variables is_a? itself methods
    nil? object_id respond_to? tap to_s
].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
SEQ_METHOD = Kernel.instance_method(:method)
def __instanceof(value, cls)
    cls = __const(cls) if String === cls
    Module === cls && cls === value
end
def __clone(value)
    value.dup
rescue StandardError
    value
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __const(name)
    path = name.to_s.delete_prefix("\\").gsub("\\", "::")
    path.split("::").any? { |part| SEQ_DENIED.include?(part) } ? nil : Object.const_get(path)
rescue NameError, LoadError
    nil
end
def __klass(object)
    Module === object ? object : object.class
end
def __reach(object, name)
    return nil if SEQ_EVALUATORS.include?(name) || !object.respond_to?(name)
    found = SEQ_METHOD.bind_call(object, name)
    return found if SEQ_PUBLIC.include?(name)
    return nil if [Kernel, BasicObject, Object].include?(found.owner)
    Kernel.method_defined?(name) && !__own?(found.source_location) ? nil : found
rescue TypeError, NameError
    nil
end
def __own?(place)
    !place.nil? && (place[0] == __FILE__ || place[0].start_with?("(eval"))
end
def __apply(found, args, named, block)
    if found.arity >= 0 && args.size != found.arity && named.empty?
        args = args.first(found.arity) + [nil] * [found.arity - args.size, 0].max
    end
    if block || __own?(found.source_location) || found.name == :new || Proc === found.receiver || Method === found.receiver
        return found.call(*args, **named, &block)
    end
    begin
        found.call(*args, **named)
    rescue *SEQ_TOLERATED
        return nil if args.empty? || !args.last.nil?
        args = args.reverse.drop_while(&:nil?).reverse
        retry
    end
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop(object, name)
    case object
    when nil then return nil
    when Hash
        return object[name] if object.key?(name)
        return object[name.to_sym] if String === name && object.key?(name.to_sym)
    when Array
        return object[name] if Integer === name
        return object[name.to_i] if String === name && name.match?(/\A[0-9]{1,9}\z/)
    when Module
        return __const("#{object}::#{name}") if String === name && name.match?(/\A[A-Z]\w*\z/) && object.const_defined?(name)
    end
    ivar = :"@#{__clean(name)}"
    return object.instance_variable_get(ivar) if object.instance_variable_defined?(ivar)
    found = __reach(object, name.to_s)
    return found if found.nil?
    found.arity.between?(-1, 0) ? __apply(found, [], {}, nil) : found
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
def __prop_update(object, name)
    __prop_set(object, name, yield(__prop(object, name)))
end
def __const_name(name)
    clean = __clean(name)
    clean.start_with?("_") || %w[BEGIN END].include?(clean) ? "C#{clean}" : clean[0].upcase + clean[1..]
end
def __constant(object, name)
    owner = __klass(object)
    name = __const_name(name)
    owner.const_defined?(name) ? owner.const_get(name) : nil
end
class Base
    def self.hello(*)
        return "hi"
    end
end
def area(w:, h: nil)
    v33 = w
    v35 = h
    v14 = self
    return v14
end
class Counter_7 < Base
    attr_accessor :n
    STEP = 8
    @@log = nil
    def __fields_7
        @n = nil
    end
    def initialize(v10 = 9223372036854775807, *)
        __fields_7()
        v11 = self
        v12 = (@n = v10)
    end
    def initialize(v56 = 1, *)
        __fields_7()
        v20 = Counter_7.new(3)
        v30 = __instanceof(v20, "n")
        puts(v30)
        v31 = nil
        v58 = __prop_set(v31, "n", v56)
    end
    def bump(*)
        v60 = self
        v57 = self
        v62 = (@n = (@n + v57 rescue __php_op(:+, @n, v57)))
        v16 = __prop_update(v62, "n") { |old| (old << (-0.0) rescue __php_op(:<<, old, (-0.0))) }
        v11 = self
        v66 = Counter_53.new(v11)
        return v66
    end
end
class Point
    def bump(*)
        v60 = self
        v57 = self
        v62 = (@n = (@n + v57 rescue __php_op(:+, @n, v57)))
        return Float::MAX
    end
end
class Base_47
    def initialize(*)
    end
    def self.hello(*)
        return "hi"
    end
end
class Counter_53 < Base_47
    attr_accessor :n
    STEP = 8
    @@log = nil
    def __fields_53
        @n = Float::MAX
    end
    def initialize(*)
        __fields_53()
        super
    end
end
v20 = Counter_7.new(3)
v44 = "hi".new()
v45 = __clone(v44)
v43 = v45
v69 = __constant(v43, "STEP")
puts(v69)
v70 = nil
puts(v70)
v30 = __instanceof(v20, "n")
puts(v30)
v31 = nil
puts(v31)
v33 = nil
v26 = __prop(v33, "n")
puts(v26)
v28 = Base.hello()
puts(v28)
