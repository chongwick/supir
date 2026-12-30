SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
def __instanceof(value, cls)
    cls = __const(cls) if String === cls
    Module === cls && cls === value
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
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
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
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
class Base_13
    def initialize(*)
    end
    def self.hello(*)
        return ""
    end
end
class Counter_19 < Base_13
    attr_accessor :n
    STEP = 8
    @@log = nil
    def __fields_19
        @n = 0
    end
    def initialize(v22 = 1, *)
        __fields_19()
        v23 = self
        v35 = Counter_19::STEP
        puts(v35)
        v36 = nil
        v24 = (@n = v36)
    end
    def bump(*)
        v26 = self
        v28 = (@n = (@n + 2 rescue __php_op(:+, @n, 2)))
        v3 = 0
        v42 = __instanceof(v3, Base_13)
        v1 = (v42 + 8 rescue __php_op(:+, v42, 8))
        return v1
    end
end
v1 = 0
v3 = 0
while (v3 < 20 rescue __js_op(:<, v3, 20))
    while true
    v8 = (v3 % 2 rescue __js_op(:%, v3, 2))
    if __js_true(v8)
        break
    end
    v42 = __instanceof(v3, Base_13)
    v1 = (v42 + 8 rescue __php_op(:+, v42, 8))
    break
    end
    (v3 = (v3 + 1 rescue __num(v3) + 1))
end
puts(v1)
