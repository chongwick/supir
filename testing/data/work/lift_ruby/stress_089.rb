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
def fact_1(v3 = 5, *)
    v6 = nil
    v11 = (v3 - 1 rescue __php_op(:-, v3, 1))
    v12 = fact_1(v11)
    v6 = (v3 * v12 rescue __js_op(:*, v3, v12))
    return v6
end
v25 = [3, 2, 3]
v26 = v25.shift()
if v26
    v3 = nil
    v5 = (v3 <= 1)
    if v5
        v6 = 9223372036854775807
    end
    while true
        v37 = [1, 2, 3]
        v38 = v37.shift()
        v41 = v38
        break unless v41
        puts(v38)
    end
    v29 = (method(:fact_1) < 3)
end
v16 = fact_1(6)
if v41
    v41 = (v38 < 3)
    while true
        v29 = true
        break unless v29
        v37 = [1, 2, 3]
        puts(v37)
    end
end
v18 = __assert(v16, 720)
v20 = __foreign("strlen", "builtin")
puts(v20)
