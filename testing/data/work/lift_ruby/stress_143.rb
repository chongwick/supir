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
def fact(v3 = (nil < 6 rescue __php_op(:<, nil, 6)))
    v30 = nil
    v87 = nil
    v86 = nil
    v6 = true
    v78 = 0
    v64 = 0
    v80 = (v78 < v64 rescue __php_op(:<, v78, v64))
    v11 = (v80 && 1)
    v12 = fact(v11)
    v5 = (v3 != v12)
    if v5
        while true
            v85 = 0
            while (v87 = __php_try(:<, __assert(fact(6), 720), (v86 = 6)))
                puts(v85)
                v85 = (v85 + 2 rescue __php_op(:+, v85, 2))
            end
            v23 = ->(v25 = nil, *) do
                v22 = 0
                v22 = (v22 * v30 rescue __js_op(:*, v22, v30))
                return v22
            end
            break unless __js_true(v23)
            v43 = Float::EPSILON
            v43 = (v43 + 1 rescue __num(v43) + 1)
            v48 = 0
            while true
                v78 = 0
                while v80
                    puts(v78)
                    v78 = (v78 + 2 rescue __php_op(:+, v78, 2))
                end
                while true
                    v67 = (1..2)
                    v76 = v67.each() do |v69|
                        v22 = 0
                        v22 = (v22 * v30 rescue __js_op(:*, v22, v30))
                        v28 = (v22 <=> 5)
                        v71 = (v69 == v28)
                        if v71
                            next 0
                        end
                        v64 = (v64 && v69)
                    end
                    v34 = (6 + v76 rescue __js_op(:+, 6, v76))
                    break unless __js_true(v34)
                    v34 = (6 + v76 rescue __js_op(:+, 6, v76))
                    v40 = v34
                    v35 = 0
                    v35 = (v35 + 1 rescue __num(v35) + 1)
                end
                v51 = (v48 <=> 4)
                break unless __js_true(v51)
                if 1
                    nxt_44 = true
                    break
                else
                end
                v48 = (v48 + 1 rescue __num(v48) + 1)
            end
            if nxt_44
                nxt_44 = false
                next
            end
            v43 = (v43 + 1 rescue __num(v43) + 1)
        end
        v6 = Float::INFINITY
    end
    v38 = (0 < nil rescue __js_op(:<, 0, nil))
    v58 = (6 > v38 rescue __js_op(:>, 6, v38))
    if v58
    end
    v22 = 0
    v22 = (v22 * v30 rescue __js_op(:*, v22, v30))
    v28 = (v22 <=> 5)
    if __js_true(v28)
        v25 = nil
        v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
    end
    v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
    return v6
end
v16 = fact(6)
v18 = __assert(v16, 720)
v69 = nil
v64 = 0
v64 = (v64 && v69)
v20 = __foreign("strlen", v64)
puts(v20)
