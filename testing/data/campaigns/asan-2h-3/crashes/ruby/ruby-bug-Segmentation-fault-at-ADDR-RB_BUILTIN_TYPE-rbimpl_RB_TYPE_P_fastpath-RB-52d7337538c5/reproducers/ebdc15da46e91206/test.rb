SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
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
class A_49
    @@b = "foo"
    def initialize(*)
    end
end
class C_63
    def initialize(*)
    end
    def self._private_method(v68 = [1], *)
        v69 = nil
        *v69 = *v68
        v88 = Array
        v72 = __instanceof(v69, v88)
        v73 = __assert(v72)
        v75 = [1]
        v76 = __assert(v69, v75)
        v2 = IO::Buffer.new(64)
        v64 = (v2 + 1 rescue __js_op(:+, v2, 1))
    end
    def self.method(*)
        v80 = self
        v81 = @_private_method
        return v81
    end
end
v2 = IO::Buffer.new(64)
v5 = v2.slice(0, 8)
v7 = v5.resize(0)
v26 = 0
class C_25
    def initialize(*)
    end
    def self._private_method(v30 = [1], *)
        v31 = nil
        *v31 = *v30
        v87 = Array
        v34 = __instanceof(v31, v87)
        v35 = __assert(v34)
        v37 = [1]
        v38 = __assert(v31, v37)
        v26 = 0
        v26 = (v26 + 1 rescue __js_op(:+, v26, 1))
    end
    def self.method(*)
        v42 = self
        v43 = @_private_method
        return v43
    end
end
v8 = v5.null?()
v9 = (!v8)
v10 = __assert(v9)
v11 = v5.empty?()
v12 = __assert(v11)
v13 = v5.valid?()
v14 = __assert(v13)
v16 = v2.size()
v17 = __assert(v16, 64)
v19 = v5.resize(1)
v21 = v5.size()
v22 = __assert(v21, 1)
v23 = v5.valid?()
v24 = __assert(v23)
