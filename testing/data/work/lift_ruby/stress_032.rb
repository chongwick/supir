SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
def fact(v3 = nil)
    puts("b")
    v25 = nil
    v22 = 0
    v22 = (v22 + v25 rescue __js_op(:+, v22, v25))
    v28 = (v22 << 5 rescue __js_op(:<<, v22, 5))
    v11 = __ushr(v3, v28)
    v12 = fact(v11)
    v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
    v20 = __foreign("strlen", "builtin")
    puts(v20)
    v21 = nil
    puts(v21)
    v6 = nil
    if __php_true(v28)
        v23 = nil
        v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
    end
    v5 = (720 <= "b" rescue __php_op(:<=, 720, "b"))
    if v5
        v6 = 1
    end
    return v6
end
v16 = fact(6)
v3 = nil
v25 = nil
v22 = 0
v22 = (v22 + v25 rescue __js_op(:+, v22, v25))
v28 = (v22 << 5 rescue __js_op(:<<, v22, 5))
v11 = __ushr(v3, v28)
v12 = fact(v11)
v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
v18 = __assert(v6, v22)
while true
    v37 = [false, 2, 3]
    v38 = v37.shift()
    v41 = v38
    v20 = __foreign("strlen", "builtin")
    puts(v20)
    v21 = nil
    if v21
        v41 = (v38 < 3)
    end
    break unless 1
    case "b"
        when v28
            puts(v16)
    end
    puts(v38)
end
v20 = __foreign("strlen", "builtin")
puts(v20)
v21 = nil
