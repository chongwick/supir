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
def fact_1(v3 = (0 < nil rescue __js_op(:<, 0, nil)), *)
    v6 = Float::INFINITY
    v53 = 0
    v66 = v53
    v53 = (v53 + 1 rescue __num(v53) + 1)
    v63 = (0 < v66 rescue __js_op(:<, 0, v66))
    v18 = __assert(v63, 720)
    v33 = (v3.respond_to?(:call) ? v3.call(v18) : nil)
    v5 = (v3 <= v33 rescue __php_op(:<=, v3, v33))
    if v5
        return
        v6 = 1
        puts(720)
        v43 = nil
        v23 = ("A" * 65536)
        v23 = (v23 + 1 rescue __num(v23) + 1)
        v52 = v23
        puts(v52)
        v47 = nil
        v11 = (0 - v47)
        v12 = fact_1(v11)
        v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
    end
    return "none"
end
puts(720)
v43 = nil
v16 = fact_1(v43)
v53 = 0
v66 = v53
v53 = (v53 + 1 rescue __num(v53) + 1)
v63 = (0 < v66 rescue __js_op(:<, 0, v66))
v18 = __assert(v63, 720)
v20 = __foreign("strlen", "builtin")
puts(v20)
