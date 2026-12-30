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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
def hot_34(v35 = nil, v36 = nil, *)
    v37 = (v35 + v36 rescue __js_op(:+, v35, v36))
    return v37
end
def fact_1(v3 = 5, *)
    v65 = nil
    v23 = nil
    v6 = nil
    v23 = ->(v25 = nil, *) do
        v22 = 0
        v22 = (v22 + v25)
        v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
        v28 = __js_try(:<, method(:hot_34), v30)
        if v28
        end
        return v22
    end
    v33 = v23.call(nil)
    v5 = (v3 * v33 rescue __php_op(:*, v3, v33))
    if __php_true(v5)
        return
        while __php_try(:<, (v65 = Float::EPSILON), 10)
            v64 = 0
            v64 = (v64 + v65 rescue __js_op(:+, v64, v65))
            v70 = v64
            v65 = (v65 + 1 rescue __num(v65) + 1)
        end
        v6 = (-Float::INFINITY)
    end
    v20 = __foreign("strlen", "builtin")
    v11 = (v3 - v20 rescue __php_op(:-, v3, v20))
    v12 = fact_1(v11)
    v6 = (v3 * v12)
    return v6
end
v3 = nil
v23 = ->(v25 = nil, *) do
    v22 = 0
    v22 = (v22 + v25)
    v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
    v28 = __js_try(:<, method(:hot_34), v30)
    if v28
    end
    return v22
end
v33 = v23.call(nil)
v5 = (v3 * v33 rescue __php_op(:*, v3, v33))
v16 = fact_1(v5)
v6 = nil
v18 = __assert(v6, 720)
v20 = __foreign("strlen", "builtin")
puts(v20)
