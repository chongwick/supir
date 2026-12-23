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
def fact_22(v24 = 5, *)
    v26 = nil
    v45 = nil
    return v45
end
def fact_1(v3 = nil, *)
    v43 = nil
    v6 = nil
    v43 = ->(v45 = nil, *) do
        v42 = 0
        v42 = (v42 + v6 rescue __js_op(:+, v42, v6))
        v48 = (v42 < Float::INFINITY)
        v85 = 0
        v85 = (v85 + v48 rescue __php_op(:+, v85, v48))
        puts(v85)
        v90 = nil
        if __js_true(v90)
            v26 = 1
            v85 = 0
            while (v85 < 6)
                v85 = (v85 + v48 rescue __php_op(:+, v85, v48))
                return
            end
        else
            puts(nil)
            v70 = nil
            v20 = __foreign("strlen", v70)
            v32 = fact_22(6)
            v26 = (v20 * v32 rescue __php_op(:*, v20, v32))
            return
        end
        v42 = (v42 + v6 rescue __js_op(:+, v42, v6))
        if __js_true(6)
            return
            v5 = (v3 <= v45 rescue __php_op(:<=, v3, v45))
            if v5
                v6 = 1
                return
            end
            v50 = (v43.respond_to?(:call) ? v43.call(v43) : nil)
        end
        return v42
    end
    v6 = nil
    return v6
end
v16 = fact_1(6)
def hot(v55, v56)
    v24 = nil
    v57 = (v24 <=> 720)
    return v57
end
v62 = hot(method(:fact_22), 2)
v24 = nil
v31 = (v24 - nil rescue __php_op(:-, v24, nil))
v18 = __assert(v62, v31)
v6 = nil
v42 = 0
v42 = (v42 + v6 rescue __js_op(:+, v42, v6))
v48 = (v42 < Float::INFINITY)
v85 = 0
v85 = (v85 + v48 rescue __php_op(:+, v85, v48))
puts(v85)
v90 = nil
puts(v90)
v26 = 1
v6 = (v26 * 6 rescue __php_op(:*, v26, 6))
