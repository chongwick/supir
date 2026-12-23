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
v1 = false
v10 = 0
def fact(v46 = (0 == 2))
    v49 = (-9223372036854775808)
    v36 = nil
    if __php_true(v36)
        v49 = 1
    end
    return v49
end
v46 = nil
v54 = (v46 - 1)
v55 = fact(v54)
v15 = 0
puts(v55, v15)
v2 = 0
while true
    while true
        v13 = (3 < nil rescue __php_op(:<, 3, nil))
        break unless v13
        v10 += 1
        while __js_true(method(:fact))
            v20 = (v15 == 2)
            if v20
                nxt_11 = true
                break
            else
                v63 = __foreign("strlen", "builtin")
                puts(v63)
                v64 = nil
                v34 = (v64..4)
                if v34.itself
                    next
                    brk_11 = true
                    break
                end
            end
            v15 = (v15 + 1 rescue __num(v15) + 1)
            v63 = __foreign("strlen", "builtin")
            v49 = (v46 * v63)
            nxt_3 = true
            break
        end
        if brk_11
            brk_11 = false
            break
        end
        if nxt_11
            nxt_11 = false
            next
        end
        break if nxt_3
        v61 = __assert(1, 2)
        v61 = (v61 + 1 rescue __num(v61) + 1)
    end
    if nxt_3
        nxt_3 = false
        next
    end
    v5 = (v2 < 10 rescue __js_op(:<, v2, 10))
    break unless v5
    v63 = __foreign("strlen", "builtin")
    puts(v63)
    v64 = nil
    v34 = (v64..4)
    v43 = v34.each() do |v36|
        v38 = (v36 == nil)
        if v38
            next 0
        end
        v31 = nil
        v31 = (v31 + v1)
    end
    v1 = (v1 + v43)
    v7 = v1
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
puts(4, v7)
