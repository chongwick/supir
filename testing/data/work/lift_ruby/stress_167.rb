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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
def fact_34(v36 = nil, *)
    v38 = nil
    if __js_true(v38)
        v38 = 1
    else
        v43 = (v36 - 1 rescue __php_op(:-, v36, 1))
        v44 = fact_34(v43)
        v38 = (v36 * v44 rescue __php_op(:*, v36, v44))
    end
    return v38
end
def fact_1(v3 = 5, *)
    v55 = nil
    v23 = ->(v25 = nil, *) do
        v87 = nil
        v89 = nil
        v94 = (v87.respond_to?(:call) ? v87.call(v89) : nil)
        v22 = (v87 + v94)
        v28 = (v22 != 5)
        if v28
            v38 = nil
            v113 = (v38 > v22)
            v30 = (v113.respond_to?(:call) ? v113.call(v25) : nil)
            while __js_true(v87.call(2))
                v98 = 0
                v98 = (v98 - 1 rescue __num(v98) - 1)
                v103 = 0
                v98 -= 1
            end
        end
        return v22
    end
    while true
        v89 = nil
        v108 = __js_try(:>=, v89, Float::MAX)
        if v108
            next
        end
        v36 = nil
        v43 = (v36 - 1 rescue __php_op(:-, v36, 1))
        v44 = fact_34(v43)
        v38 = (v36 * v44 rescue __php_op(:*, v36, v44))
        v5 = (v3 <= v38 rescue __php_op(:<=, v3, v38))
        if v5
            v6 = 1
        end
        v55 = ->(v57 = nil, *) do
            v54 = 0
            v54 = (v54 << v57 rescue __js_op(:<<, v54, v57))
            v60 = (v54 < 5 rescue __js_op(:<, v54, 5))
            if v60
                v62 = (v55.respond_to?(:call) ? v55.call(v57) : nil)
            end
            return v54
        end
        break unless __js_true(v55)
        v70 = nil
        if __js_true(v70)
            break
        end
        v103 = 0
        v103 = (v103 + 1 rescue __num(v103) + 1)
    end
    v6 = nil
    v20 = __foreign("strlen", 0)
    if __php_true(v20)
        v70 = 1
    end
    v6 = (v3 * v55 rescue __php_op(:*, v3, v55))
    v54 = 0
    return v54
end
v16 = fact_1(6)
v87 = nil
v89 = nil
v94 = (v87.respond_to?(:call) ? v87.call(v89) : nil)
v22 = (v87 + v94)
v18 = __assert(v16, v22)
v20 = __foreign("strlen", 0)
puts(v20)
