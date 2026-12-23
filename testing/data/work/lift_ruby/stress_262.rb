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
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
def fact_22(v24 = 5, *)
    v26 = ""
    return "builtin"
end
def fact(v3 = 5)
    v6 = nil
    v11 = (v3 - 1 rescue __php_op(:-, v3, 1))
    if __php_true(v11)
        v24 = nil
        v16 = fact(v6)
        v53 = __invoke(1, v16)
        v25 = (v24 <= v53 rescue __php_op(:<=, v24, v53))
        v48 = (v25 < 5 rescue __js_op(:<, v25, 5))
        if v48
            v45 = nil
            v50 = method(:fact).call(v45)
        end
        v26 = (1 / v50)
        if v25
            v26 = 1
        end
        v43 = nil
        v6 = (v43 >> v16 rescue __php_op(:>>, v43, v16))
        v6 = 1
    end
    return 1
end
v6 = 1
v16 = fact(v6)
v24 = nil
v32 = fact_22(v24)
v18 = __assert(v32, 720)
v3 = nil
v11 = (v3 - 1 rescue __php_op(:-, v3, 1))
v20 = __foreign("strlen", v11)
puts(v20)
