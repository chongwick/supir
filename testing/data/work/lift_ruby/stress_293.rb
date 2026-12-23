SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
def __instanceof(value, cls)
    cls = __const(cls) if String === cls
    Module === cls && cls === value
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
def __to_f(value)
    case value
    when true then 1.0
    else value.respond_to?(:to_f) ? value.to_f : 0.0
    end
end
def __to_object(value)
    case value
    when nil then {}
    when Hash then value
    when Array then value.each_with_index.to_h { |item, index| [index, item] }
    when Integer, Float, String, true, false then { "scalar" => value }
    else value
    end
end
def __const(name)
    path = name.to_s.delete_prefix("\\").gsub("\\", "::")
    path.split("::").any? { |part| SEQ_DENIED.include?(part) } ? nil : Object.const_get(path)
rescue NameError, LoadError
    nil
end
v1 = 12
v2 = 5
v3 = (v1 + v2 rescue __php_op(:+, v1, v2))
puts(v3)
v4 = nil
v5 = (v1 <= v2 rescue __js_op(:<=, v1, v2))
puts(v5)
class Base_99
    def initialize(*)
    end
    def self.hello(*)
        return "hi"
    end
end
class Counter_105 < Base_99
    attr_accessor :n
    STEP = 8
    @@log = nil
    def __fields_105
        @n = 0
    end
    def initialize(*)
        __fields_105()
        super
    end
    def bump(*)
        v112 = self
        v114 = (@n = (@n + 2 rescue __php_op(:+, @n, 2)))
        v115 = @n
        return v115
    end
end
v118 = Counter_105.new(3)
v128 = __instanceof(v118, Base_99)
puts(v128)
v9 = (__php_true(v1) && __php_true(v2))
puts(v9)
v11 = (v1 % v2 rescue __php_op(:%, v1, v2))
puts(v11)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v69 = v1
v1 -= 1
puts(v69)
v70 = nil
v15 = (v1.to_s + v70.to_s)
puts(v15)
v17 = (v1 == v2)
puts(v17)
v19 = (v1 != v2)
puts(v19)
v21 = (v1.eql?(v2))
puts(v21)
v23 = (!v1.eql?(v2))
puts(v23)
puts(v3)
v27 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
puts(v27)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
def late_130(v136 = nil, *v137)
    Object.define_method(:inner_138) do |*|
        v139 = (v136 + 10 rescue __js_op(:+, v136, 10))
        return v139
        return
    end
    v141 = inner_138()
    return v141
end
v145 = [1, 2]
v146 = v145.map(&method(:late_130))
puts(v146)
v147 = nil
v31 = (v147 >= v2 rescue __php_op(:>=, v147, v2))
puts(v31)
v32 = nil
v33 = (v1 <=> v2)
puts(v33)
v35 = (v1 / v2 rescue __php_op(:/, v1, v2))
puts(v35)
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v39)
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
v43 = (v1 | v2 rescue __php_op(:|, v1, v2))
puts(v43)
puts(0)
v47 = (v1 << v2)
puts(v47)
v49 = (v1 >> v2 rescue __php_op(:>>, v1, v2))
puts(v49)
v51 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
puts(v51)
v53 = (__php_true(v1) && __php_true(v4))
puts(v53)
v55 = (-v1 rescue -__num(v1))
puts(v55)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v59 = (-v1 rescue -__num(v1))
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v1 = (v1 - 1 rescue __num(v1) - 1)
v63 = v1
puts(v63)
v1 = (v1 - 1 rescue __num(v1) - 1)
v65 = v1
puts(v65)
v67 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v67)
v73 = (__php_true(v1) ? Float::EPSILON : "no")
puts(v73)
v75 = __to_i(v1)
puts(v75)
v76 = nil
v77 = __to_f(v1)
puts(v77)
v79 = v1.to_s
puts(v79)
puts(v76)
v83 = Array(v1)
puts(v83)
v85 = __to_object(v1)
puts(v85)
