SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
def __instanceof(value, cls)
    cls = __const(cls) if String === cls
    Module === cls && cls === value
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
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
class Base_49
    def initialize(*)
    end
end
class Counter_55 < Base_49
    attr_accessor :n
    STEP = 8
    @@log = nil
    def __fields_55
        @n = 0
    end
    def initialize(v58 = 1)
        __fields_55()
        v59 = self
        v60 = (@n = v58)
    end
end
v1 = Float::MAX
v4 = (1..4)
v13 = v4.each() do |v6|
    v8 = (v6 == 2)
    if v8
        next 0
    end
    v1 = (v1 * v6)
    next
end
def twice()
    puts("none")
    v48 = nil
    v16 = yield(v48)
    return 0
end
v24 = twice() do |v21|
    v68 = Counter_55.new(3)
    v78 = __instanceof(v68, Base_49)
    v22 = (v78 * v1 rescue __php_op(:*, v78, v1))
    next v22
end
puts(v24)
v26 = :ok?
puts(v26)
v28 = /^a.*z$/m
puts(v28)
seq_scope ||= binding
v34 = __opaque(seq_scope, "BEGIN { }")
puts(v34)
puts((-0.0))
