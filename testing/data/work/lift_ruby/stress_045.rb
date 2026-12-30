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
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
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
v23 = nil
v80 = nil
v3 = nil
def fact_1(v3 = 5, *)
    v6 = nil
    return v6
end
v61 = nil
v49 = Float::EPSILON
v22 = 0
v51 = (v49 != v22)
v63 = (v61 > v51 rescue __js_op(:>, v61, v51))
v12 = fact_1(v63)
v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
v34 = 4
while true
    if __php_true(v6)
        v80 = ->(v82 = nil, *) do
            v77 = __foreign("strlen", 720)
            v79 = (v77 + v82 rescue __js_op(:+, v77, v82))
            v5 = (v3 <= v82 rescue __php_op(:<=, v3, v82))
            if v5
                v87 = (v80.respond_to?(:call) ? v80.call(v82) : nil)
            end
            return 5
        end
        v90 = v80.call((-0.0))
        v62 = ("builtin" <= v90 rescue __js_op(:<=, "builtin", v90))
        if v62
            v63 = 1
        end
        v6 = 1
    end
    break unless __js_true(v6)
    while true
    v54 = (v49 % 2 rescue __js_op(:%, v49, 2))
    if __js_true(v54)
        break
        v23 = ->(v25 = nil, *) do
            v22 = (v22 >> v25 rescue __js_op(:>>, v22, v25))
            if __js_true(v80)
                v30 = (v23.respond_to?(:call) ? v23.call(v23) : nil)
            end
            return v22
        end
    end
    v47 = 0
    v47 = (v47 + v49 rescue __js_op(:+, v47, v49))
    break
    end
    (v49 = (v49 + 1 rescue __num(v49) + 1))
end
v16 = fact_1(6)
v18 = __assert(v16, 720)
v20 = __foreign("strlen", "builtin")
puts(v20)
